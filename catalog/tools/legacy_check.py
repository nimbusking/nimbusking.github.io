#!/usr/bin/env python3
"""检查老平台型号清单：来源留存、型号出处、查漏结论和收录理由。"""
import argparse, hashlib, json, re, sys, tempfile
from collections import defaultdict
from pathlib import Path
from urllib.parse import urlsplit

CHIPSETS = {
    'lga1151': 'Z170 Z270 B150 B250 H170 H270 H110 Q150 Q170 Q250 Q270 C232 C236',
    'am4': 'X370 X470 X570 B350 B450 B550 A320 A520 PRO500 PRO560 PRO565 X300 A300 B300',
    'lga1151-300': 'Z370 Z390 B360 B365 H370 H310 Q370 C242 C246',
    'lga1200': 'Z490 Z590 B460 B560 H470 H570 H410 H510 Q470 Q570 W480 W580',
}
CHIPSETS = {k: set(v.split()) for k, v in CHIPSETS.items()}
# 厂商标称但不在 Intel 常规列表里的名称，以及少数跨代搭配
CHIPSETS['lga1151'] |= {'H100', 'H110C', 'B250C'}
CHIPSETS['lga1151-300'] |= {'H310C', 'H311'}
CHIPSETS['lga1200'] |= {'H511', 'H310', 'H310C', 'B360', 'B365', 'H370', 'Z390'}
EXCLUDE = set('server industrial mining oem form-factor other-platform unverified'.split())
MERGE = set('alias channel revision'.split())
# 名称命中这些写法的收录项很可能越界，须在 note 说明保留理由
SUSPECT = re.compile(r'BTC|MINING|CHIA|IPC|-IM-|-EM-|IMB|^MS-\d|^P1[0-2][A-Z]|^M[WXZ]\d\d|^X1[12]S|DESKMINI|JUPITER|^E3C', re.I)
BRANDS = set('asus msi gigabyte asrock biostar colorful maxsun jingyue onda galaxy nzxt evga ecs soyo'.split())
OFFICIAL = ('asus.com', 'asus.com.cn', 'msi.com', 'msi.cn', 'gigabyte.com', 'gigabyte.cn', 'aorus.com', 'asrock.com',
            'asrockchina.com.cn', 'biostar.com.tw', 'biostar-usa.com', 'biostar-europe.com', 'biostar.cn', 'colorful.cn', 'colorfulgroup.com', 'maxsun.com',
            'maxsun.com.cn', 'jginyue.com.cn', 'jginyue.com', 'onda.cn', 'galax.com', 'szgalaxy.com', 'nzxt.com', 'evga.com',
            'ecs.com.tw', 'ecsusa.com', 'soyo.com.cn', 'soyocn.net', 'supermicro.com', 'asrockrack.com')
norm = lambda s: re.sub(r'[^a-z0-9+一-鿿]', '', s.lower())
official = lambda url: any((urlsplit(url).hostname or '') == h or (urlsplit(url).hostname or '').endswith('.' + h) for h in OFFICIAL)


def rows(path):
    return [json.loads(l) for l in path.read_text().splitlines() if l.strip()]


def check(folder, slug):
    bad, texts, src = [], {}, {}
    for s in rows(folder / 'sources.jsonl'):
        sid = s['sid']
        if sid in src: bad.append(f'{sid} 来源编号重复')
        src[sid] = s
        for name, digest in (('file', 'sha256'), ('text', 'text_sha256')):
            p = (folder / s[name]).resolve()
            if folder.resolve() not in p.parents or not p.is_file():
                bad.append(f'{sid} 缺少留存文件 {s[name]}'); break
            data = p.read_bytes()
            if not data or hashlib.sha256(data).hexdigest() != s[digest]: bad.append(f'{sid} {name} 摘要不符')
            if name == 'text': texts[sid] = norm(data.decode('utf-8', 'replace'))
        if s['kind'] not in {'official-catalog', 'official-support', 'official-cpu-list', 'official-memory-list',
                             'official-download', 'official-page', 'third-party-lead'}: bad.append(f'{sid} 来源类型不对')
        if not re.match(r'20\d\d-\d\d-\d\dT', s['fetched_at']): bad.append(f'{sid} 缺少获取时间')

    items, used = {}, defaultdict(set)
    kept = set()  # 收录与合并项引用的来源
    for r in rows(folder / 'inventory.jsonl'):
        if r['decision'] != 'exclude': kept |= set(r['sources'])
        k = r['key']
        if k in items: bad.append(f'{k} 重复')
        items[k] = r
    for sid, s in src.items():
        # 只被排除项引用的工控厂商网站不要求登记
        if s['kind'] != 'third-party-lead' and not official(s['url']) and (sid in kept or not any(sid in r['sources'] for r in items.values())):
            bad.append(f"{sid} 不是登记的官方域名 {s['url']}")
    same = defaultdict(list)
    for k, r in items.items():
        if r['decision'] not in {'include', 'merge', 'exclude'}: bad.append(f'{k} 处理结论不对')
        if r['decision'] != 'exclude' and r['chipset'] not in CHIPSETS[slug]: bad.append(f"{k} 芯片组不属于本平台 {r['chipset']}")
        if r['decision'] != 'include' and len(r.get('reason') or '') < 4: bad.append(f'{k} 缺少理由')
        if r['decision'] == 'merge' and items.get(r.get('into'), {}).get('decision') != 'include': bad.append(f'{k} 合并目标无效')
        kinds = {'exclude': EXCLUDE, 'merge': MERGE}.get(r['decision'])
        if kinds and r.get('category') not in kinds: bad.append(f"{k} 类别不对 {r.get('category')}")
        if r['decision'] == 'include' and SUSPECT.search(r['model']) and len(r.get('note') or '') < 8: bad.append(f'{k} 疑似越界，须说明保留理由')
        good = [s for s in r['sources'] if s in src and src[s]['kind'] != 'third-party-lead']
        if len(good) != len(r['sources']) or not good: bad.append(f'{k} 缺少官方来源')
        for s in good:
            if norm(r['model']) not in texts.get(s, ''): bad.append(f'{k} 在 {s} 中找不到型号')
            used[r['brand']].add(s)
        if r['decision'] == 'include':
            if not official(r.get('url') or ''): bad.append(f'{k} 缺少官方网址')
            same[r['brand'], norm(r['model']), norm(r.get('revision') or '')].append(k)
    bad += [f'同名重复 {v}' for v in same.values() if len(v) > 1]

    brands = {b['brand']: b for b in json.loads((folder / 'brands.json').read_text())}
    for b in sorted(BRANDS - set(brands)): bad.append(f'{b} 没有品牌结论')
    for b in sorted(set(used) - set(brands)): bad.append(f'{b} 未登记品牌')
    for b, x in brands.items():
        s = [src[i] for i in x['sources'] if i in src]
        off = {(i['kind'], i['url']) for i in s if i['kind'] != 'third-party-lead'}
        if b in used and (len(off) < 2 or len({k for k, _ in off}) < 2): bad.append(f'{b} 官方查漏来源不足两种')
        if b not in used and (len(off) < 1 or len(x.get('note') or '') < 6): bad.append(f'{b} 没有型号，须附官方来源并说明')

    leads = rows(folder / 'leads.jsonl')
    if not leads: bad.append('没有第三方查漏记录')
    for l in leads:
        s = src.get(l['source'])
        if not s or s['kind'] != 'third-party-lead': bad.append(f"线索 {l['name']} 来源无效"); continue
        if norm(l['name']) not in texts.get(l['source'], ''): bad.append(f"线索 {l['name']} 不在来源中")
        if l.get('key') not in items and len(l.get('reason') or '') < 6: bad.append(f"线索 {l['name']} 没有结论")
    count = lambda d: sum(r['decision'] == d for r in items.values())
    info = {'收录': count('include'), '合并': count('merge'), '排除': count('exclude'), '来源': len(src), '线索': len(leads)}
    return bad, info


def selftest():
    """正确样本通过，每种故意写错的样本都必须被拦下。"""
    def build(d, change=None):
        text = 'Z390 Taichi  B365M-HDV  H310M-HDV  H310M-IM-A'
        lead = 'Z390 Taichi and Z390 Ghost'
        def put(n, t): (d / n).write_text(t); return hashlib.sha256(t.encode()).hexdigest()
        a, b = put('a.txt', text), put('b.txt', lead)
        src = [{'sid': f'S{i}', 'url': u, 'kind': k, 'fetched_at': '2026-12-26T00:00:00Z', 'file': f, 'sha256': h, 'text': f, 'text_sha256': h}
               for i, (u, k, f, h) in enumerate([('https://www.asrock.com/mb/index.asp', 'official-catalog', 'a.txt', a),
               ('https://www.asrock.com/support/cpu.asp', 'official-cpu-list', 'a.txt', a), ('https://www.anandtech.com/x', 'third-party-lead', 'b.txt', b)])]
        x = lambda m, c, **k: {'key': 'asrock/' + norm(m), 'brand': 'asrock', 'model': m, 'chipset': c, 'url': 'https://www.asrock.com/mb/x',
                               'sources': ['S0'], 'decision': 'include', **k}
        inv = [x('Z390 Taichi', 'Z390'), x('B365M-HDV', 'B365'), x('H310M-HDV', 'H310', decision='merge', into='asrock/b365mhdv', reason='测试合并', category='alias')]
        brands = [{'brand': b, 'sources': ['S0', 'S1'], 'note': '官方目录未列本平台型号'} for b in BRANDS]
        leads = [{'name': 'Z390 Taichi', 'source': 'S2', 'key': 'asrock/z390taichi'}, {'name': 'Z390 Ghost', 'source': 'S2', 'reason': '官网查无此型号'}]
        if change: change(src, inv, brands, leads)
        for n, v in (('sources', src), ('inventory', inv), ('leads', leads)): (d / (n + '.jsonl')).write_text('\n'.join(map(json.dumps, v)))
        (d / 'brands.json').write_text(json.dumps(brands))
        return check(d, 'lga1151-300')[0]
    cases = {
        '型号不在来源': lambda s, i, b, l: i[0].update(model='Z390 Fake'),
        '摘要不符': lambda s, i, b, l: s[0].update(sha256='0' * 64),
        '非官方来源': lambda s, i, b, l: s[0].update(url='https://example.com/a'),
        '仿冒域名': lambda s, i, b, l: s[0].update(url='https://fakeasrock.com/a'),
        '别的平台': lambda s, i, b, l: i[0].update(chipset='Z490'),
        '重复型号': lambda s, i, b, l: i.append({**i[0], 'key': 'asrock/again'}),
        '排除无理由': lambda s, i, b, l: i[0].update(decision='exclude', category='oem'),
        '类别不对': lambda s, i, b, l: i[2].update(category='oem'),
        '疑似工控': lambda s, i, b, l: i[0].update(model='H310M-IM-A'),
        '合并目标无效': lambda s, i, b, l: i[2].update(into='asrock/none'),
        '只有第三方': lambda s, i, b, l: i[0].update(sources=['S2']),
        '品牌漏查': lambda s, i, b, l: b.pop(),
        '来源不足两种': lambda s, i, b, l: [x.update(sources=['S0']) for x in b],
        '线索无结论': lambda s, i, b, l: l[1].update(reason=''),
        '没有线索': lambda s, i, b, l: l.clear(),
        '路径越界': lambda s, i, b, l: s[0].update(file='../a.txt'),
    }
    for name, change in {'正确样本': None, **cases}.items():
        with tempfile.TemporaryDirectory() as d:
            bad = build(Path(d), change)
        if bool(bad) != bool(change): sys.exit(f'自测失败：{name} {bad}')
    print(f'自测通过，正确样本放行，{len(cases)} 种错误全部拦下')


if __name__ == '__main__':
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--platform', choices=CHIPSETS)
    p.add_argument('--selftest', action='store_true')
    a = p.parse_args()
    if a.selftest: selftest(); sys.exit()
    if not a.platform: p.error('需要 --platform 或 --selftest')
    try: bad, info = check(Path(__file__).resolve().parents[1] / '.work/legacy' / a.platform, a.platform)
    except (OSError, ValueError, KeyError, TypeError) as e: sys.exit(f'清单缺失或格式错误：{e!r}')
    print(info)
    for b in bad[:60]: print('✗', b)
    sys.exit(f'未通过，共 {len(bad)} 处' if bad else print('清单检查通过'))
