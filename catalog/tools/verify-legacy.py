"""直接核对发布快照、品牌引文和验收原件，不调用导入或构建程序。"""
import gzip
import hashlib
import json
import sys
from collections import Counter
from pathlib import Path

root = Path(__file__).resolve().parents[1]
slug = sys.argv[1]
folder = root / '.work/legacy' / slug
platform = root / 'platforms' / slug


def lines(name):
    return list(map(json.loads, (folder / (name + '.jsonl')).read_text().splitlines()))


def name(item):
    model, rev = item['model'], item['revision']
    return model if rev in model else f'{model} ({rev})'


release = json.loads((root / 'release.json').read_text())
path, = [p for p in release['current'] if p.startswith('static/data/' + slug + '.')]
content = (root.parent / 'source/motherboard' / path).read_bytes()
assert hashlib.sha256(content).hexdigest() == release['current'][path]['sha256']
data = json.loads(content)
assert data['platform'] == slug and len(gzip.compress(content)) <= 400000
fields = {f['key'] for f in json.loads((root / 'platforms/lga1700/fields.json').read_text())
          if f['role'] in ('value', 'reference')}
fields.update('cpu_support pcie2_x4 pcie2_x1 pci_slots u2_ports'.split())
assert {f['key'] for f in data['fields']} == fields
inventory = [i for i in lines('inventory') if i['decision'] == 'include']
items = {i['key']: i for i in inventory}
rows = lines('collect/records')
records = {r['key']: r for r in rows}
assert len(records) == len(rows) == len(inventory) and records.keys() == items.keys()
decisions = lines('collect/resolved') + lines('collect/fixes')
latest = {}
for d in decisions:
    pair = d['key'], d['field']
    if pair in latest and latest[pair] != d['final']:
        assert latest[pair] == d['before'], pair
    latest[pair] = d['final']
for (key, field), value in latest.items():
    assert records[key]['core'][field] == value, key
pending = {}
for key, row in records.items():
    missing = [k for k, v in row['core'].items() if v is None]
    if len(missing) >= 3:
        pending[key] = missing
assert json.loads((platform / 'pending.json').read_text()) == [
    dict(key=k, missing=pending[k]) for k in items if k in pending]
merged = json.loads((platform / 'merged.json').read_text())
groups = {g[0]: g for g in merged}
urls = {e['eid']: e['url'] for e in lines('collect/evidence')}
proof = json.loads((platform / 'evidence.json').read_text())
series = set(next(r['core']['cpu'] for r in rows if r['core']['cpu']))
seen = set()
statuses = ('yes', 'partial', 'no', 'unknown')
states = {k: Counter(dict.fromkeys(statuses, 0)) for k in sorted(series)}
links = {'manual_en': '英文手册', 'manual_zh_cn': '简体中文手册', 'product_page': '厂商资料'}
for board in data['boards']:
    serial = board['row']
    assert board['id'] == f'{slug}-{serial:06d}'
    primary = proof['members'][board['id']][0]
    item = items[primary]
    members = groups.pop(primary, [primary])
    assert proof['members'][board['id']] == members
    raw = board['raw']
    assert set(raw) == fields and raw['model'] == name(item)
    aliases, sources = [], set()
    for key in members:
        assert key not in seen and key not in pending, key
        seen.add(key)
        r, i = records[key], items[key]
        assert raw['brand'].lower().replace(' ', '') == i['brand'] == board['normalized']['brand']
        if key != primary:
            aliases.append(name(i))
        aliases.extend(i['aliases'])
        sources.update(r.get('sources', []))
        for field in fields - {'brand', 'model'}:
            v = r['values'].get(field)
            if field in links and v:
                sources.add(v)
                if field != 'product_page' or key == primary:
                    assert board['links'][field]['url'] == v, key
                v = links[field]
            assert raw[field] == v, (key, field)
        c = r['core']
        assert board['cpu'].keys() == series and set(board['cpu'].values()) <= set(statuses), key
        assert board['cpu'] == (c['cpu'] or dict.fromkeys(series, 'unknown')), key
        n = board['normalized']
        # 后来校订过的数量以校订表为准，不再与原件比较。
        edited = {k for k, e in board.get('edits', {}).items() if e['changed']}
        for k, field in [('x16','pcie_x16_count'),('m2','m2_count'),('sata','sata_count')]:
            assert field in edited or n[field]['value'] == c[k], (key, k)
        for k in ['wifi','form','memory','chipset']:
            assert n[k] == (c[k] or 'unknown'), (key,k)
        assert n['slots'] == str(c['dimm'] or 'unknown')
        if None not in (c['usb_a'], c['usb_c']) and 'rear_usb_total' not in edited:
            assert n['rear_usb_total'] == dict(a=c['usb_a'], c=c['usb_c'])
        assert r['notes'] == records[primary]['notes']
        facts = proof['proofs'][key]
        for field, f in dict(r['facts'], identity={'quotes':[r['identity']]}).items():
            if f.get('status') == 'absent':
                continue
            refs = facts[field]
            if f.get('status') == 'image':
                assert proof['quotes'][refs['image']] == [urls[f['eid']],f['observation']]
                refs = refs.get('quotes')
            if 'quotes' in f:
                expected = [[urls[q['eid']], q['quote']] for q in f['quotes']]
                assert [proof['quotes'][j] for j in refs] == expected, (key,field)
                if field == 'core.cpu':
                    sources.update(url for url, _ in expected)

    notes = dict(records[primary]['notes'])
    if aliases:
        notes['model'] = '涵盖版本及别名：' + '、'.join(dict.fromkeys(aliases))
    assert board['notes'] == {k:[dict(cell='规格',text=v)] for k,v in notes.items()}, primary
    assert bool(board.get('archived')) == any(records[k].get('archived') for k in members), primary
    assert sources == {v['url'] for v in board['links'].values()} | set(board.get('sources', [])), primary
    for k, state in board['cpu'].items():
        states[k][state] += 1
assert len(proof['members']) == len(data['boards'])
assert not groups and seen == records.keys() - pending.keys() == proof['proofs'].keys()
print('验收', len(rows), '裁定及修正', len(decisions), '待补', len(pending),
      '合并减少', len(seen)-len(data['boards']), '发布', len(data['boards']))
print('逐项一致，无多出或遗漏。字段', len(fields), '去重引文及图证', len(proof['quotes']),
      'gzip 字节', len(gzip.compress(content)))
for key, values in states.items():
    print(key, dict(values), '筛选命中', values['yes'] + values['partial'])
