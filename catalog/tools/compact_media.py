"""把一个平台已收录的无损大图换成质量 95 的有损 WebP。不联网，不发布，保留备份里的无损文件。
省不到一成的保留无损。用法：python3 tools/compact_media.py am4 [--install]"""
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
backup = Path(f'/mnt/soft/doc/{slug}-media-{media["sha256"][:16]}')
images = ROOT / '.work' / slug / 'images'


def shrink(large):
    raw = (backup / 'images' / large['file']).read_bytes()
    if sha(raw) != large['sha256']:
        raise ValueError('备份与清单不符 ' + large['file'])
    packed = magick(raw, '-strip', '-define', 'webp:method=6', '-define', 'webp:use-sharp-yuv=1',
                    '-quality', '95', 'webp:-')
    if dimensions(packed) != dimensions(raw):
        raise ValueError('有损图尺寸改变 ' + large['file'])
    if len(packed) > len(raw) * .9:
        return len(raw), len(raw), None
    return len(raw), len(packed), dict(lossy=True, rgba=pixels(packed), large=variant(images, packed))


todo = {p['large']['sha256']: p['large'] for p in media['items'] if not p.get('lossy')}
with concurrent.futures.ThreadPoolExecutor(12) as pool:
    done = dict(zip(todo, pool.map(shrink, todo.values())))
print(slug, '大图', len(done), '改为有损', sum(bool(v[2]) for v in done.values()),
      'MB', round(sum(v[0] for v in done.values()) / 1e6, 1), '→', round(sum(v[1] for v in done.values()) / 1e6, 1))
if '--install' in sys.argv:
    for p in media['items']:
        change = done.get(p['large']['sha256'], (0, 0, None))[2]
        if change:
            p.update(change)
            name = p['large']['file']
            store(backup / 'images' / name, (images / name).read_bytes())
    content = dump(media)
    store(backup / f'media-{sha(content)[:16]}.json', content)
    file.write_bytes(content)
