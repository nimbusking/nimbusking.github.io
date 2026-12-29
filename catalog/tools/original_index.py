"""生成主板原图索引，存在仓库外的 /mnt/soft/doc/主板原图索引。只读取备份，不联网，不改动任何图片。
每次收录或压缩图片后重新运行。用法：python3 tools/original_index.py"""
import concurrent.futures
import csv
import hashlib
import json
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).parents[1]
DOC = Path('/mnt/soft/doc')
OUT = DOC / '主板原图索引'
ROLE = {'board': '主板图', 'rear_io': '接口图'}
URL = 'https://img.nimbusk.cc/mb/full/'


def load(path):
    return json.loads(path.read_bytes())


def history(path):
    """各历史版本里（型号、图种、原图）对应的无损大图，用来找回压缩前的文件。"""
    old = {}
    rel = path.relative_to(ROOT.parent)
    revs = subprocess.check_output(['git', 'log', '--format=%H', '--', rel], cwd=ROOT.parent, text=True).split()
    for rev in reversed(revs):
        got = subprocess.run(['git', 'show', f'{rev}:{rel}'], cwd=ROOT.parent, capture_output=True)
        if got.returncode:
            continue
        data = json.loads(got.stdout)
        for p in data if isinstance(data, list) else data['items']:
            if not p.get('lossy') and p.get('large'):
                old[key(p)] = p['large']
    return old


def key(p):
    return p['target'], p.get('profile', ''), p['role'], p['original']


rows = []
for folder in sorted((ROOT / 'platforms').iterdir()):
    if not (folder / 'media.json').exists():
        continue
    slug = folder.name
    site = ROOT.parent / 'source/motherboard'
    name = re.search(re.escape(slug) + r'\.[0-9a-f]{16}\.json', (site / slug / 'index.md').read_text())[0]
    names = {b['id']: b['raw'] for b in load(site / 'static/data' / name)['boards']}
    media = load(folder / 'media.json')
    sets = [(folder / 'media.json', media['items'], DOC / f'{slug}-media-{media["sha256"][:16]}', False)]
    if (folder / 'added/media.json').exists():
        sets.append((folder / 'added/media.json', load(folder / 'added/media.json'), DOC / ('gap-media-' + slug), True))
        records = load(folder / 'added/records.json')
    for path, items, backup, added in sets:
        old = history(path)
        # 补录原图以校验值命名，扩展名与清单可能不同（jpg / jpeg）。
        stored = {f.stem: f for f in (backup / 'originals').iterdir()} if added else {}
        for p in items:
            ids = [p['target']]
            if added and p['target'] in records:
                ids = [f'{slug}-{n:06d}' for n in sorted(set(records[p['target']]['ids'].values()))]
            src = stored.get(p['original'], backup / 'originals' / p['file']) if added else backup / Path(p['file']).name
            raw = old.get(key(p)) if p.get('lossy') else p['large']
            rows.append(dict(
                平台=slug, 编号=' '.join(ids), 品牌=names[ids[0]].get('brand', ''), 型号=names[ids[0]].get('model', ''),
                图种=ROLE[p['role']], 原图=str(src), 原图校验=p['original'],
                无损大图=str(backup / 'images' / raw['file']) if raw else '', 无损校验=raw['sha256'] if raw else '',
                线上大图=URL + p['large']['sha256'] + '.webp', 线上格式='有损' if p.get('lossy') else '无损',
                来源页=p.get('ref', '') if str(p.get('ref', '')).startswith('http') else '原始表格 ' + str(p.get('ref', '')),
                图片地址=p.get('evidence', '')))
ids = load(ROOT / 'hedt/data/identities.json')
hedt = {ids[b['key']]: b for f in (ROOT / 'hedt/data').glob('*.json') if f.stem != 'identities' for b in load(f)}
# HEDT 原图分批存放，文件名不统一，按内容找。
found = {}
for p in sorted((DOC / 'hedt-media').rglob('*')):
    if p.is_file() and p.parent.name != 'images' and p.stat().st_size > 2000:
        found.setdefault(hashlib.sha256(p.read_bytes()).hexdigest(), p)
for p in load(ROOT / 'hedt/media.json'):
    b = hedt[p['id']]
    large = p['large']['sha256']
    rows.append(dict(
        平台='hedt', 编号=p['id'], 品牌=b['brand'], 型号=b['model'], 图种=ROLE[p['role']],
        原图=str(found[p['original']]), 原图校验=p['original'],
        无损大图=str(DOC / 'hedt-media/images' / (large[:24] + '.webp')), 无损校验=large,
        线上大图=URL + large + '.webp', 线上格式='无损', 来源页=p['page'], 图片地址=p['url']))


def inspect(item):
    path, want = item
    # 内容和修改时间未变的文件不重复核验。
    stat = Path(path).stat() if Path(path).exists() else None
    mark = [want, stat.st_size, stat.st_mtime_ns] if stat else None
    if mark and seen.get(path, [None])[0] == mark:
        return path, tuple(seen[path][1])
    path, result = check(path, want)
    if mark and result[0] == '完好':
        seen[path] = [mark, result]
    return path, result


def check(path, want):
    try:
        raw = Path(path).read_bytes()
    except OSError:
        return path, ('缺失', '', '', '')
    size = subprocess.run(['magick', 'identify', '-format', '%w %h\n', path + '[0]'], capture_output=True, text=True).stdout.split()
    return path, ('完好' if hashlib.sha256(raw).hexdigest() == want else '校验不符', *(size[:2] or ('', '')), len(raw))


cache = ROOT / '.work/original-index.json'
seen = json.loads(cache.read_text()) if cache.exists() else {}
todo = {r[a]: r[b] for r in rows for a, b in (('原图', '原图校验'), ('无损大图', '无损校验')) if r[a]}
with concurrent.futures.ThreadPoolExecutor(12) as pool:
    state = dict(pool.map(inspect, todo.items()))
for r in rows:
    r['原图状态'], r['原图宽'], r['原图高'], r['原图字节'] = state[r['原图']]
    r['无损状态'] = state[r['无损大图']][0] if r['无损大图'] else '从未生成（收录时直接用有损）'
cache.write_text(json.dumps(seen))
OUT.mkdir(exist_ok=True)
fields = ('平台 编号 品牌 型号 图种 原图状态 原图宽 原图高 原图字节 原图 无损状态 无损大图 '
          '线上格式 线上大图 来源页 图片地址 原图校验 无损校验').split()
with (OUT / '原图索引.csv').open('w', newline='', encoding='utf-8-sig') as f:
    w = csv.DictWriter(f, fields)
    w.writeheader()
    w.writerows(rows)
(OUT / '原图索引.json').write_text(json.dumps([{k: r[k] for k in fields} for r in rows], ensure_ascii=False, indent=1))
originals = {r['原图']: r['原图字节'] or 0 for r in rows}
bad = [r for r in rows if r['原图状态'] != '完好' or r['无损状态'] in ('缺失', '校验不符')]
print('条目', len(rows), '原图', len(originals), 'GB', round(sum(originals.values()) / 1e9, 2), '有问题', len(bad))
for r in bad[:20]:
    print(r['编号'], r['图种'], r['原图状态'], r['无损状态'], r['原图'], r['无损大图'])
