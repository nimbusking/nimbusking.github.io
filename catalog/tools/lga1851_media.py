"""Prepare locally reviewed manufacturer photos. No network or publishing."""
import argparse
import concurrent.futures
import json
import os
import re
import subprocess
from collections import Counter
from pathlib import Path
from codec import encode, sha

ROOT = Path(__file__).resolve().parents[1]
SLUG = 'lga1851'
OMITTED = '尚未核实符合型号和图种的独立厂商图片。'
WORK = ROOT / '.work/lga1851'
IMAGES = WORK / 'images'
DATA = ROOT / 'platforms/lga1851'


def store(path, content):
    path.parent.mkdir(mode=0o700, parents=True, exist_ok=True)
    try:
        with path.open('xb') as f:
            f.write(content)
    except FileExistsError:
        if path.is_symlink() or path.read_bytes() != content:
            raise ValueError('文件内容不符 ' + str(path))


def dump(obj):
    return (json.dumps(obj, ensure_ascii=False, indent=2) + '\n').encode()


LOSSY = True  # 大图用质量 95 的有损 WebP。设为 False 可改回无损


def prepare(entry, *, panel_only=False):
    raw = Path(entry['file']).read_bytes()
    original = sha(raw)
    if raw.startswith(b'\xff\xd8\xff'):
        fmt = 'jpeg'
    elif raw.startswith(b'\x89PNG\r\n\x1a\n'):
        fmt = 'png'
    elif raw.startswith(b'RIFF') and raw[8:12] == b'WEBP':
        fmt = 'webp'
    else:
        raise ValueError('原图格式异常 ' + entry['file'])
    # Only read raster input. The preview and zoom use the same framing.
    cmd = ['magick', '-limit', 'thread', '1', '-limit', 'width', '16384',
           '-limit', 'height', '16384', fmt + ':-[0]']
    def convert(*args):
        return subprocess.check_output(cmd + list(args), input=raw, timeout=90)

    cache = WORK / (original + '-' + entry['role'] + ('-panel' if panel_only and entry['role']=='rear_io' else '') + ('-q95' if LOSSY else '') + '.json')
    if cache.exists():
        meta = json.loads(cache.read_bytes())
        for variant in ('thumb', 'large'):
            photo = meta[variant]
            if sha((IMAGES / photo['file']).read_bytes()) != photo['sha256']:
                raise ValueError('成品缓存与摘要不符')
    else:
        # Trim only the uniform outside border. Some rear panels are upright.
        size = convert('-format', '%w %h %@', 'info:').decode().split()
        w, h = map(int, size[:2])
        bounds = re.fullmatch(r'(\d+)x(\d+)\+(\d+)\+(\d+)', size[2])
        if not bounds or w*h > 80_000_000:
            raise ValueError('原图尺寸异常 ' + entry['file'])
        cw, ch, x, y = map(int, bounds.groups())
        # A one-pixel JPEG edge falls entirely inside the retained padding.
        if panel_only and w-cw <= 4 and h-ch <= 4:
            cw, ch, x, y = w, h, 0, 0
        if cw * ch < 10000 or max(cw, ch) < 300:
            raise ValueError('图片有效区域太小 ' + entry['file'])
        x1, y1, x2, y2 = max(0,x-4), max(0,y-4), min(w,x+cw+4), min(h,y+ch+4)
        crop = f'{x2-x1}x{y2-y1}+{x1}+{y1}'
        rotate = -90 if entry['role'] == 'rear_io' and ch > cw * (2 if panel_only else 1) else 0
        args = ['-crop',crop,'+repage']
        if rotate:
            args += ['-rotate', str(rotate)]
        framed = convert(*args, '-resize','2048x2048>', '-depth','8','-strip','png:-')
        meta = encode(IMAGES,framed,**({'lossy':True} if LOSSY else {}))
        meta.pop('original')
        meta.update(width=w, height=h, crop=crop, rotate=rotate)
        store(cache,dump(meta))
    if not panel_only and meta['large']['w'] < meta['large']['h'] and entry['role'] == 'rear_io':
        raise ValueError('后置接口图方向待核对 ' + entry['file'])
    caption = {'caption': entry['caption']} if entry.get('caption') else {}
    return dict(target=entry['id'], role=entry['role'], ref=entry['page'],
                evidence=entry['url'], reason=entry['reason'], file=original+'.'+fmt,
                original=original, **caption, **meta)


def main():
    os.umask(0o077)
    ap = argparse.ArgumentParser()
    ap.add_argument('review',type=Path,nargs='+',help='本机逐图核对清单')
    ap.add_argument('--workers',type=int,default=5,choices=range(1,13))
    ap.add_argument('--add',action='store_true',help='清单只含新图，已收录的图片原样沿用')
    ap.add_argument('--install',action='store_true',help='写入最终清单、缩略图和原件备份')
    ap.add_argument('--backup',type=Path)
    args = ap.parse_args()
    entries = sorted((v for f in args.review for v in json.loads(f.read_bytes())),
                     key=lambda v:(v['id'],v['role']))
    ids = {('%s-%06d' % (SLUG,n)):k for k,n in json.loads((DATA/'identities.json').read_bytes()).items()}
    if not entries or len({(e['id'],e['role']) for e in entries}) != len(entries):
        raise ValueError('未选图或同一记录同一图种重复')
    if not all(e['id'] in ids and e['role'] in ('board','rear_io') and e['reason'] for e in entries):
        raise ValueError('图片记录未核准')
    IMAGES.mkdir(parents=True,exist_ok=True)
    with concurrent.futures.ThreadPoolExecutor(args.workers) as pool:
        items = list(pool.map(prepare,entries))
    kept = json.loads((DATA/'media.json').read_bytes())['items'] if args.add else []
    if {(p['target'],p['role']) for p in kept} & {(e['id'],e['role']) for e in entries}:
        raise ValueError('新图与已收录的图片重复')
    print(len(items),'条引用',len(set(p['large']['file'] for p in items)),'张图')
    if not args.install:
        return
    shared = Counter(p['large']['sha256'] for p in kept+items)
    for p in items:
        if shared[p['large']['sha256']] > 1:
            p.setdefault('caption', '厂商为多个型号使用相同的图片，请核对实物版本。')
    version = subprocess.check_output(['node','--input-type=module','-e',
        "import { buildData } from './tools/data.mjs'; console.log(JSON.parse(buildData('"+SLUG+"')).source.sha256)"],
        cwd=ROOT,text=True).strip()
    backup = args.backup or Path('/mnt/soft/doc/'+SLUG+'-media-'+version[:16])
    if not backup.is_absolute() or backup.resolve().is_relative_to(ROOT.parent):
        raise ValueError('备份应在仓库外')
    backup.mkdir(mode=0o700,exist_ok=True)
    if backup.resolve() != backup or backup.stat().st_mode & 0o077:
        raise ValueError('备份目录必须为独占目录')
    for e,p in zip(entries,items):
        raw = Path(e['file']).read_bytes()
        if sha(raw) != p['original']:
            raise ValueError('原图已变更')
        store(backup/p['file'],raw)
        for key in ['thumb','large']:
            file = p[key]['file']
            buf = (IMAGES/file).read_bytes()
            store(backup/'images'/file,buf)
            if key == 'thumb':
                store(DATA/'images'/file,buf)
    items = sorted(kept+items,key=lambda p:(p['target'],p['role']))
    omitted = []
    covered = {(p['target'],p['role']) for p in items}
    for target in sorted(ids):
        for role in ['board','rear_io']:
            if (target,role) not in covered:
                omitted.append(dict(target=target,role=role,reason=OMITTED))
    manifest = dump(dict(sha256=version,items=items,omitted=omitted))
    store(backup/('media-'+sha(manifest)[:16]+'.json'),manifest)
    (DATA/'media.json').write_bytes(manifest)
    print('备份',backup,'未选用',len(omitted))


if __name__ == '__main__':
    main()
