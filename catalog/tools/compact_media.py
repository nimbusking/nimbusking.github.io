"""把一个平台已收录的无损大图换成质量 95 的有损 WebP。不联网，不发布，保留备份里的无损文件。
省不到一成的保留无损。补录图片（added/media.json）一并处理。结果记在 .work，再次运行不重算。
用法：python3 tools/compact_media.py am4 [--install]"""
import concurrent.futures
import json
import os
import sys
from pathlib import Path

from codec import dimensions, magick, pixels, sha, variant
from lga1851_media import ROOT, dump, store

os.umask(0o077)
slug = sys.argv[1]
file = ROOT / 'platforms' / slug / 'media.json'
media = json.loads(file.read_bytes())
extra = ROOT / 'platforms' / slug / 'added/media.json'
# 每份清单：路径、内容、图片列表、无损备份、待发布大图
sets = [(file, media, media['items'], Path(f'/mnt/soft/doc/{slug}-media-{media["sha256"][:16]}'),
         ROOT / '.work' / slug / 'images')]
if extra.exists():
    added = json.loads(extra.read_bytes())
    sets.append((extra, added, added, Path('/mnt/soft/doc/gap-media-' + slug), ROOT / '.work/gap/images'))
log = ROOT / '.work' / slug / 'compact.json'
known = json.loads(log.read_text()) if log.exists() else {}


def shrink(large, backup, images):
    raw = (backup / 'images' / large['file']).read_bytes()
    if sha(raw) != large['sha256']:
        raise ValueError('备份与清单不符 ' + large['file'])
    old = known.get(large['sha256'])
    if old and (not old[2] or (images / old[2]['large']['file']).exists()):
        return old
    packed = magick(raw, '-strip', '-define', 'webp:method=6', '-define', 'webp:use-sharp-yuv=1',
                    '-quality', '95', 'webp:-')
    if dimensions(packed) != dimensions(raw):
        raise ValueError('有损图尺寸改变 ' + large['file'])
    if len(packed) > len(raw) * .9:
        return len(raw), len(raw), None
    return len(raw), len(packed), dict(lossy=True, rgba=pixels(packed), large=variant(images, packed))


results = []
with concurrent.futures.ThreadPoolExecutor(18) as pool:
    for _, _, items, backup, images in sets:
        todo = {p['large']['sha256']: p['large'] for p in items if not p.get('lossy')}
        results.append(dict(zip(todo, pool.map(lambda x: shrink(x, backup, images), todo.values()))))
done = {k: v for r in results for k, v in r.items()}
log.write_text(json.dumps({**known, **done}))
print(slug, '大图', len(done), '改为有损', sum(bool(v[2]) for v in done.values()),
      'MB', round(sum(v[0] for v in done.values()) / 1e6, 1), '→', round(sum(v[1] for v in done.values()) / 1e6, 1),
      '需上传', round(sum(v[1] for v in done.values() if v[2]) / 1e6, 1), flush=True)
if '--install' in sys.argv:
    for (path, content, items, backup, images), result in zip(sets, results):
        for p in items:
            change = result.get(p['large']['sha256'], (0, 0, None))[2]
            if change:
                p.update(change)
                name = p['large']['file']
                store(backup / 'images' / name, (images / name).read_bytes())
        content = dump(content)
        store(backup / f'media-{sha(content)[:16]}.json', content)
        path.write_bytes(content)
