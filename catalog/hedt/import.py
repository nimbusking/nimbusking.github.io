"""把验收过的采集结果写成 data/<页>.json。本机使用，采集目录不入库。
python3 -I catalog/hedt/import.py [采集目录]"""
import json, re, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
WORK = Path(sys.argv[1]) if len(sys.argv) > 1 else HERE.parent / '.work/hedt'
rows = lambda p: [json.loads(l) for l in p.read_text().splitlines() if l.strip()] if p.exists() else []
targets = {t['key']: t for t in rows(WORK / 'targets.jsonl')}
fields = json.loads((HERE / 'fields.json').read_text())
from_url = lambda u: u.strip().replace(' ', '%20')
LINKS = [f['key'] for f in fields if f['role'] == 'reference']
ORDER = [f['key'] for f in fields]


def chipset(text):
    """返回（筛选用的分组，页面显示的原文）。国产板常只写“B85/H81系列”，不替厂商确定具体型号。"""
    show = re.sub(r'\s*/\s*', ' / ', re.sub(r'^Intel\s*|\s*(芯片组|芯片)$', '', text.strip(), flags=re.I)).upper()
    show = re.sub(r'(?<=[A-Z0-9])\s*系列', ' 系列', show)
    if re.fullmatch(r'X99|X299|X399|TRX\d0|WRX\d0|W[78]90', show):
        return show, show
    if re.search(r'C61\d', show):
        return 'C612', show
    if re.search(r'[BHQZ]8\d|[HQ]M8\d|8 ?系列', show):
        return '8 系列', show
    if re.search(r'[PHQ]5\d|[HPQ]M5\d', show):
        return '5 系列', show
    assert re.search(r'系列', show), '芯片组无法归类 ' + text
    return '未写明', show


# 盲核后回原文裁定的更正，叠加在采集记录上，原记录不改。
rulings = {}
for rule in rows(WORK / 'rulings.jsonl'):
    rulings.setdefault(rule['key'], []).append(rule)
pages, skip = {}, {r['key'] for r in rows(WORK / 'rejected.jsonl')}
# 第二批在 old/hedt，用了网页存档里的官网旧页面。
for line in [*sorted((WORK / 'lines').iterdir()), *sorted((WORK.parent / 'old/hedt/lines').glob('*'))]:
    urls = {e['eid']: re.sub(r'(/web/\d+)id_/', r'\1/', from_url(e['url'])) for e in rows(line / 'evidence.jsonl') if e.get('kind') != 'image'}
    for r in rows(line / 'records.jsonl'):
        if r['key'] in skip:
            continue
        for rule in rulings.pop(r['key'], []):
            for path, value in rule['set'].items():
                *parents, last = path.split('.')
                node = r
                for name in parents:
                    node = node.setdefault(name, {})
                node[last] = value
        t, v = targets[r['key']], r['values']
        used = [q['eid'] for f in [{'quotes': [r['identity']]}, *r['facts'].values()] for q in f.get('quotes', [])]
        links = {k: from_url(v[k]) for k in LINKS if k in v}
        sources = [u for u in dict.fromkeys(urls[e] for e in used) if u not in links.values()][:4]
        pages.setdefault(t['page'], []).append({
            'key': r['key'], 'brand': t['brand'], 'model': r.get('model', t['model']), 'core': {**r['core'], 'chipset': chipset(r['core']['chipset'])[0]},
            'chipset': chipset(r['core']['chipset'])[1],
            'values': {k: v[k].strip() for k in ORDER if k in v and k not in LINKS},
            'links': links, 'sources': sources,
            **({'archived': True} if any('//web.archive.org/' in urls[e] for e in used) else {}),
            'notes': {k: r['notes'][k] for k in ORDER if r.get('notes', {}).get(k)},
        })
assert not set(rulings) - skip, f'裁定没有对应的记录 {list(rulings)}'
# 编号一经分配不再改变，分享链接和收藏靠它定位。
known = HERE / 'data/identities.json'
ids = json.loads(known.read_text()) if known.exists() else {}
for page, boards in sorted(pages.items()):
    boards.sort(key=lambda b: b['key'])
    last = max([int(i[-6:]) for k, i in ids.items() if k.startswith(page + '/')], default=0)
    for b in boards:
        if b['key'] not in ids:
            last += 1
            ids[b['key']] = f'{page}-{last:06d}'
        b['id'] = ids[b['key']]
    (HERE / f'data/{page}.json').write_text('[\n' + ',\n'.join(json.dumps(b, ensure_ascii=False) for b in boards) + '\n]\n')
    print(page, len(boards))
known.write_text(json.dumps(dict(sorted(ids.items())), ensure_ascii=False, indent=1) + '\n')
