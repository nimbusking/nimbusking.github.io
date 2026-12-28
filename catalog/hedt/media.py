"""加工采集到的官方图片：无损大图留在本机待上传，缩略图随站点发布。不联网。
python3 -I catalog/hedt/media.py [采集目录]"""
import concurrent.futures, json, os, re, subprocess, sys
from collections import Counter
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / 'tools'))
from codec import encode, pixels, sha  # noqa: E402

WORK = Path(sys.argv[1]) if len(sys.argv) > 1 else HERE.parent / '.work/hedt'
OUT = WORK / 'webp'
CACHE = WORK / 'webp-meta'
THUMBS = HERE.parents[1] / 'source/hedt/static/images'
MAGIC = {b'\xff\xd8\xff': 'jpeg', b'\x89PN': 'png', b'RIF': 'webp'}
rows = lambda p: [json.loads(l) for l in p.read_text().splitlines() if l.strip()] if p.exists() else []


def prepare(job):
    raw = Path(job['path']).read_bytes()
    assert sha(raw) == job['sha256'], '原图已变 ' + job['key']
    rotate = job.get('rotate')
    cache = CACHE / f"{job['sha256']}-{job['role']}-{rotate}.json"
    if cache.exists():
        meta = json.loads(cache.read_text())
        if all((OUT / meta[v]['file']).exists() for v in ('thumb', 'large')):
            if 'rgbaSha256' not in meta['large']:
                # encode 已确认大图与原图像素一致，旧缓存从大图补算摘要。
                meta['large']['rgbaSha256'] = pixels((OUT / meta['large']['file']).read_bytes())
                cache.write_text(json.dumps(meta))
            return job, meta
    fmt = MAGIC[raw[:3]]
    cmd = ['magick', '-limit', 'thread', '1', fmt + ':-[0]']
    run = lambda *a: subprocess.run([*cmd, *a], input=raw, capture_output=True, check=True, timeout=90).stdout
    w, h, box = run('-format', '%w %h %@', 'info:').decode().split()
    w, h = int(w), int(h)
    cw, ch, x, y = map(int, re.fullmatch(r'(\d+)x(\d+)\+(\d+)\+(\d+)', box).groups())
    if w * h > 80_000_000 or max(cw, ch) < 300:
        raise ValueError('有效区域异常 ' + job['key'])
    x1, y1, x2, y2 = max(0, x - 4), max(0, y - 4), min(w, x + cw + 4), min(h, y + ch + 4)
    args = ['-crop', f'{x2 - x1}x{y2 - y1}+{x1}+{y1}', '+repage']
    if rotate is None:
        rotate = -90 if job['role'] == 'rear_io' and ch > cw * 1.5 else 0
    if rotate:
        args += ['-rotate', str(rotate)]
    meta = encode(OUT, run(*args, '-resize', '2048x2048>', '-depth', '8', '-strip', 'png:-'))
    meta = {'thumb': meta['thumb'], 'large': {**meta['large'], 'rgbaSha256': meta['rgba']}}
    meta['large']['bytes'] = (OUT / meta['large']['file']).stat().st_size
    cache.write_text(json.dumps(meta))
    return job, meta


def main():
    for d in (OUT, CACHE, THUMBS):
        d.mkdir(parents=True, exist_ok=True)
    ids = json.loads((HERE / 'data/identities.json').read_text())
    live = {b['key'] for p in HERE.glob('data/*.json') if p.stem != 'identities' for b in json.loads(p.read_text())}
    drop = {(r['key'], r['role'], r['sha256']) for r in rows(WORK / 'rejected-images.jsonl')}
    turn = {(r['key'], r['role']): r['rotate'] for r in rows(WORK / 'rotate.jsonl')}
    jobs = []
    for line in sorted((WORK / 'lines').iterdir()):
        for r in rows(line / 'images.jsonl'):
            k = r['key'], r['role']
            if r['key'] in live and (*k, r['sha256']) not in drop:
                jobs.append({**r, 'path': str(line / r['file']), **({'rotate': turn[k]} if k in turn else {})})
    with concurrent.futures.ThreadPoolExecutor(8) as pool:
        done = list(pool.map(prepare, jobs))
    shared = Counter(m['large']['sha256'] for _, m in done)
    items = []
    for j, m in done:
        note = j.get('caption') or ''
        # 只留提醒读者的说明，“某型号主板正面”之类不显示。
        note = note if re.search('共用|相同|不同|版本|修订|批次|渲染|颜色|差异|裁切|标注图|线图|原图较小|转自|手册|规格书', note) else ''
        caption = note or ('厂商为多个型号使用相同的图片，请核对实物版本。' if shared[m['large']['sha256']] > 1 else '')
        t, g = m['thumb'], m['large']
        items.append({'id': ids[j['key']], 'role': j['role'], **({'caption': caption} if caption else {}),
                      'page': j['page'], 'url': j['url'], 'original': j['sha256'],
                      'thumb': {k: t[k] for k in ('file', 'w', 'h', 'sha256')},
                      'large': {k: g[k] for k in ('sha256', 'w', 'h', 'bytes', 'rgbaSha256')}})
    items.sort(key=lambda i: (i['id'], i['role']))
    assert len({(i['id'], i['role']) for i in items}) == len(items), '同一图种重复'
    keep = {i['thumb']['file'] for i in items}
    for f in THUMBS.iterdir():
        if f.name not in keep:
            f.unlink()
    for f in keep:
        (THUMBS / f).write_bytes((OUT / f).read_bytes())
    (HERE / 'media.json').write_text('[\n' + ',\n'.join(json.dumps(i, ensure_ascii=False) for i in items) + '\n]\n')
    big = {i['large']['sha256']: i['large']['bytes'] for i in items}
    print(len(items), '条图片，大图', len(big), '张', round(sum(big.values()) / 2**20), 'MB，缩略图',
          round(sum((THUMBS / f).stat().st_size for f in keep) / 2**20, 1), 'MB')


if __name__ == '__main__':
    os.umask(0o022)
    main()
