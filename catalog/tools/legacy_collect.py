#!/usr/bin/env python3
"""检查老平台采集结果，并与独立复核的关键字段比对。"""
import argparse, hashlib, json, random, re, sys, tempfile
from collections import Counter
from pathlib import Path
from urllib.parse import urlsplit
sys.path.insert(0, str(Path(__file__).resolve().parent))
from legacy_check import OFFICIAL, rows

INTEL = {'lga1151': '6 7 8 9', 'lga1151-300': '6 7 8 9', 'lga1200': '10 11'}
SERIES = {k: set(v.split()) for k, v in INTEL.items()}
SERIES['am4'] = set('A R1000 R2000 R2000G R3000 R3000G R4000 R5000 R5000G'.split())
FORMS = set('ATX M-ATX Mini-ITX Mini-DTX Mini-STX E-ATX'.split())
MEMORY = {'DDR4', 'DDR3', 'DDR3L', 'DDR4+DDR3', 'DDR4+DDR3L', 'DDR3+DDR3L'}
CORE = 'chipset cpu form memory dimm m2 sata x16 wifi usb_a usb_c lan'.split()
# 关键字段对应的展示字段，两边数量必须一致
SHOWN = {'dimm': 'dimm_slots', 'm2': 'm2_count', 'sata': 'sata_count', 'x16': 'pcie_x16_count'}
IMAGE = re.compile(rb'\x89PNG|\xff\xd8\xff|RIFF|GIF8')
IMAGE_OK = {'core.usb_a', 'core.usb_c', 'core.x16', 'core.dimm', 'core.sata', 'core.wifi', 'core.lan', 'core.m2', 'core.form'}
squash = lambda s: re.sub(r'\s+', '', s).casefold()


def valid(field, v, slug):
    if field == 'cpu': return isinstance(v, dict) and set(v) == SERIES[slug] and set(v.values()) <= {'yes', 'partial', 'no', 'unknown'} and bool(set(v.values()) & {'yes', 'partial'})
    if field == 'form': return v in FORMS
    if field == 'memory': return v in MEMORY
    if field == 'wifi': return v in {'onboard', 'optional', 'none', 'versions'}
    if field == 'lan': return isinstance(v, list) and v == sorted(v, reverse=True) and all(x in (0.1, 1, 2.5, 5, 10) for x in v)
    if field == 'chipset': return isinstance(v, str) and bool(re.fullmatch(r'[A-Z]+\d+[A-Z]?', v))
    return type(v) is int and 0 <= v <= 16


class Folder:
    """资料目录：核对摘要，并检查引文是否真的出现在留存文字中。"""
    def __init__(self, path):
        self.path, self.bad, self.src, self.text, self.images = path, [], {}, {}, []
        for s in rows(path / 'evidence.jsonl'):
            e = s['eid']
            if e in self.src: self.bad.append(f'{e} 编号重复')
            self.src[e] = s
            host = urlsplit(s['url']).hostname or ''
            if not any(host == h or host.endswith('.' + h) for h in OFFICIAL): self.bad.append(f'{e} 不是官方域名 {host}')
            for n, d in (('file', 'sha256'), ('text', 'text_sha256')):
                p = (path / s[n]).resolve()
                if not p.is_relative_to(path.resolve()) or not p.is_file(): self.bad.append(f'{e} 缺少文件 {n}'); continue
                data = p.read_bytes()
                if hashlib.sha256(data).hexdigest() != s[d]: self.bad.append(f'{e} 摘要不符 {n}')
                if n == 'text': self.text[e] = squash(data.decode('utf-8', 'replace'))

    def fact(self, where, f):
        """filled 要有逐字引文，absent 要写原因和两个查过的地址。"""
        if f.get('status') == 'filled':
            if not f.get('quotes'): self.bad.append(f'{where} 缺少引文')
            for q in f.get('quotes') or []:
                if q['eid'] not in self.src or not squash(q['quote']) or squash(q['quote']) not in self.text.get(q['eid'], ''):
                    self.bad.append(f"{where} 引文不在资料中 {q['quote'][:50]}")
        elif f.get('status') == 'image':
            # 官方产品图：文字资料没写清时使用，须写明在图上看到什么、文字为何不够
            s = self.src.get(f.get('eid'), {})
            if s.get('kind') != 'image' or not IMAGE.match((self.path / s.get('file', '')).read_bytes()[:12] if s else b''): self.bad.append(f'{where} 图片依据无效')
            if len(f.get('observation') or '') < 8 or len(f.get('reason') or '') < 6: self.bad.append(f'{where} 须写明图上所见和采用图片的原因')
            self.images.append(where)
        elif f.get('status') == 'absent':
            if len(f.get('reason') or '') < 6 or len(set(f.get('tried') or [])) < 2: self.bad.append(f'{where} 须写原因和两个查过的地址')
        else: self.bad.append(f'{where} 状态不对')


def check(path, slug, keys, fields, partial=False, review=False):
    """records.jsonl 每行一款：key, core, values, notes, identity, facts。"""
    F = Folder(path); bad = F.bad; seen, stat, picks = {}, Counter(), []
    for r in rows(path / 'records.jsonl'):
        k = r['key']
        if k in seen or k not in keys: bad.append(f'{k} 重复或不在清单中')
        seen[k] = r
        F.fact(k + ' 型号', {'status': 'filled', 'quotes': [r['identity']]})
        core, values, notes, facts = r['core'], r.get('values', {}), r.get('notes', {}), r['facts']
        if set(core) != set(CORE): bad.append(f'{k} 关键字段不全')
        if set(values) - fields or set(notes) - fields: bad.append(f'{k} 未知字段 {sorted((set(values) | set(notes)) - fields)}')
        for n, v in core.items():
            w = f'{k}.{n}'; f = facts.get('core.' + n, {})
            F.fact(w, f); stat[n, f.get('status')] += 1
            if f.get('status') == 'image' and 'core.' + n not in IMAGE_OK: bad.append(f'{w} 不能以图片为依据')
            if (v is None) != (f.get('status') == 'absent'): bad.append(f'{w} 值与状态不符')
            if v is not None and not valid(n, v, slug): bad.append(f'{w} 取值不对 {v}' + ('，各系列都要写 yes / partial / no / unknown，见 COLLECT.md“处理器支持四种结论”' if n == 'cpu' else ''))
            if v is not None: picks.append(w)
        for n, v in values.items():
            if v is None or (isinstance(v, str) and not v.strip()): bad.append(f'{k}.{n} 空值应省略')
            else: F.fact(f'{k}.{n}', facts.get(n, {})); picks.append(f'{k}.{n}'); stat['展示字段', facts.get(n, {}).get('status')] += 1
        state = set((core.get('cpu') or {}).values())
        if state & {'partial', 'unknown'} and not notes.get('cpu_support'): bad.append(f'{k} 部分支持或未确认须写批注')
        if 'no' in state and not facts.get('core.cpu', {}).get('closed'): bad.append(f'{k} 写了不支持，须在 facts 的 core.cpu.closed 说明依据的是完整列表')
        if review: continue  # 复核只交关键字段
        for n, field in SHOWN.items():
            if core.get(n) is None: continue
            m = re.match(r'(\d+)', str(values.get(field, '')))
            if not m or int(m[1]) != core[n]: bad.append(f'{k} {field} 与关键字段不一致')
        if core.get('usb_a') is not None and core.get('usb_c') is not None:
            if values.get('rear_usb_total') != f"{core['usb_a']}A{core['usb_c']}C": bad.append(f'{k} rear_usb_total 与关键字段不一致')
            ports = [values.get(n) for n in ('rear_usb_a_10g', 'rear_usb_a_5g', 'rear_usb_a_480m')]
            if all(type(p) is int for p in ports) and sum(ports) != core['usb_a']: bad.append(f'{k} USB-A 分项合计不符')
        lines = [l for l in str(values.get('m2_layout', '')).splitlines() if l.strip()]
        if core.get('m2') and lines and len(lines) != core['m2']: bad.append(f'{k} M.2 布局行数与数量不符')
        gens = [int(x) for x in re.findall(r'(\d+)\s*[×x]\s*PCIe', str(values.get('pcie_x16_generations', '')))]
        if core.get('x16') and gens and sum(gens) != core['x16']: bad.append(f'{k} 长槽代际合计不符')
    if not partial and set(seen) != keys: bad.append(f'缺少 {len(keys - set(seen))} 款 {sorted(keys - set(seen))[:5]}')
    seed = hashlib.sha256((path / 'records.jsonl').read_bytes()).hexdigest()
    pick = random.Random(seed).sample(sorted(picks), min(60, len(picks)))
    return bad, seen, {'记录': len(seen), '资料': len(F.src), '空缺': {n: stat[n, 'absent'] for n in CORE}, '展示值': stat['展示字段', 'filled'] + stat['展示字段', 'image'], '图片依据': len(F.images), '抽样': pick}


def compare(a, b, resolved=()):
    """两份独立结果逐项比对。裁定项须写明最终值，且与采集结果一致。"""
    done = {(x['key'], x['field']): x for x in resolved}
    out, same = [], 0
    for k in sorted(set(a) & set(b)):
        for n in CORE:
            x, y = a[k]['core'].get(n), b[k]['core'].get(n)
            if x == y: same += 1; continue
            d = done.get((k, n))
            if not d or 'final' not in d or d['final'] != x or len(d.get('reason') or '') < 6 or (x is not None and not d.get('quote')): out.append({'key': k, 'field': n, 'collect': x, 'review': y})
    return same, out


def selftest():
    text = 'Z390 Taichi Intel Z390 ATX 4 DIMM DDR4 three M.2 eight SATA 6A1C'
    q = {'eid': 'E0', 'quote': 'Z390 Taichi'}
    def rec():
        core = dict(chipset='Z390', cpu={'6': 'no', '7': 'no', '8': 'yes', '9': 'yes'}, form='ATX', memory='DDR4', dimm=4, m2=1, sata=8, x16=3, wifi='onboard', usb_a=6, usb_c=1, lan=[2.5, 1])
        values = dict(dimm_slots=4, m2_count='1x', sata_count='8x', pcie_x16_count='3x', rear_usb_total='6A1C',
                      rear_usb_a_10g=1, rear_usb_a_5g=5, rear_usb_a_480m=0, m2_layout='M2_1 x4', pcie_x16_generations='3× PCIe 3.0')
        ok = {'status': 'filled', 'quotes': [q]}
        return {'key': 'a', 'identity': q, 'core': core, 'values': values, 'notes': {}, 'facts': {**{'core.' + n: dict(ok) for n in core}, **{n: dict(ok) for n in values}, 'core.cpu': {**ok, 'closed': '完整支持表'}}}
    fields = set(rec()['values']) | {'cpu_support'}
    def run(change=None):
        with tempfile.TemporaryDirectory() as t:
            d = Path(t); (d / 't.txt').write_text(text); h = hashlib.sha256(text.encode()).hexdigest()
            src = {'eid': 'E0', 'url': 'https://www.asrock.com/a', 'file': 't.txt', 'sha256': h, 'text': 't.txt', 'text_sha256': h}
            r = rec()
            if change: change(r, src)
            (d / 'evidence.jsonl').write_text(json.dumps(src)); (d / 'records.jsonl').write_text(json.dumps(r))
            return check(d, 'lga1151-300', {'a'}, fields)[0]
    cases = {
        '编造引文': lambda r, s: r['facts']['core.sata'].update(quotes=[{'eid': 'E0', 'quote': 'six SATA'}]),
        '缺引文': lambda r, s: r['facts'].pop('m2_layout'),
        '关键字段缺失': lambda r, s: r['core'].pop('lan'),
        '空值无原因': lambda r, s: (r['core'].update(wifi=None), r['facts'].update({'core.wifi': {'status': 'absent'}})),
        '展示不一致': lambda r, s: r['values'].update(sata_count='6x'),
        'USB 总数不符': lambda r, s: r['values'].update(rear_usb_a_5g=4),
        'M.2 行数不符': lambda r, s: r['values'].update(m2_layout='a\nb'),
        '代际不符': lambda r, s: r['values'].update(pcie_x16_generations='2× PCIe 3.0'),
        '部分支持无批注': lambda r, s: r['core']['cpu'].update({'9': 'partial'}),
        '缺系列结论': lambda r, s: r['core']['cpu'].pop('6'),
        '不支持无依据': lambda r, s: r['facts']['core.cpu'].pop('closed'),
        '未确认无批注': lambda r, s: r['core']['cpu'].update({'9': 'unknown'}),
        '处理器越界': lambda r, s: r['core']['cpu'].update({'10': 'yes'}),
        '资料被改': lambda r, s: s.update(sha256='0'),
        '非官方': lambda r, s: s.update(url='https://example.com'),
        '型号不在清单': lambda r, s: r.update(key='b'),
        '型号引文错误': lambda r, s: r.update(identity={'eid': 'E0', 'quote': 'Z390 Extreme4'}),
        '未知字段': lambda r, s: r['values'].update(foo='1'),
    }
    img = {'status': 'image', 'eid': 'E0', 'observation': '背板图可见六个 Type-A', 'reason': '规格页未写接口形态'}
    cases['图片不是图'] = lambda r, s: (s.update(kind='image'), r['facts'].update({'core.usb_a': img}))
    cases['芯片组凭图'] = lambda r, s: r['facts'].update({'core.chipset': img})
    for name, c in {'正确样本': None, **cases}.items():
        bad = run(c)
        if bool(bad) != bool(c): sys.exit(f'自测失败：{name} {bad}')
    a, b = {'a': rec()}, {'a': rec()}
    assert compare(a, b) == (len(CORE), [])
    b['a']['core']['sata'] = 6; assert len(compare(a, b)[1]) == 1
    d = {'key': 'a', 'field': 'sata', 'final': 6, 'reason': '规格页写明八个', 'quote': 'x'}
    assert compare(a, b, [d])[1] and not compare(a, b, [{**d, 'final': 8}])[1]
    print(f'自测通过，{len(cases)} 种错误和未裁定的差异全部拦下')


if __name__ == '__main__':
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--platform', choices=SERIES); p.add_argument('--folder', type=Path); p.add_argument('--review', type=Path)
    p.add_argument('--review-only', action='store_true', help='复核线程自查，只看关键字段'); p.add_argument('--partial', action='store_true'); p.add_argument('--selftest', action='store_true')
    a = p.parse_args()
    if a.selftest: selftest(); sys.exit()
    work = Path(__file__).resolve().parents[1] / '.work/legacy' / a.platform
    keys = {r['key'] for r in rows(work / 'inventory.jsonl') if r['decision'] == 'include'}
    fields = {f['key'] for f in json.loads((Path(__file__).resolve().parents[1] / 'platforms/lga1700/fields.json').read_text())
              if not f['key'].startswith('gap_') and f['key'] != 'phase_separator'} | set('cpu_support pcie2_x4 pcie2_x1 pci_slots u2_ports'.split())
    fields -= {'brand', 'model', 'board_image', 'tier', 'rear_io_image'}
    folder = a.folder or work / 'collect'
    bad, mine, info = check(folder, a.platform, keys, fields, a.partial, a.review_only)
    sample = info.pop('抽样'); print(info)
    if a.review:
        bad2, other, info2 = check(a.review, a.platform, keys, fields, a.partial, True); info2.pop('抽样'); print('复核', info2)
        res = folder / 'resolved.jsonl'
        same, diff = compare(mine, other, rows(res) if res.exists() else ())
        (folder / 'diff.json').write_text(json.dumps(diff, ensure_ascii=False, indent=1))
        print(f'关键字段一致 {same}，未裁定 {len(diff)}，见 diff.json'); bad += bad2 + [f"未裁定 {d['key']}.{d['field']}" for d in diff]
    unknown = Counter(n for r in mine.values() for n, x in (r['core'].get('cpu') or {}).items() if x == 'unknown'); print('处理器未确认', dict(unknown))
    print('抽样', *sample, sep='\n  ')
    for b in bad[:60]: print('✗', b)
    sys.exit(f'未通过，共 {len(bad)} 处' if bad else print('检查通过'))
