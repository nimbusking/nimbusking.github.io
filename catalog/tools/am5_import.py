"""AM5 profiles. Only the local candidate may contain unreviewed links."""
import hashlib
import json
import math
import posixpath
import re
import unicodedata
from collections import Counter
from urllib.parse import unquote, urlsplit
from xml.etree import ElementTree as ET
from zipfile import ZipFile

from import_xlsx import WORK, REL, digest, inline, load, require, save, text

PROFILES = ('raphael', 'phoenix1', 'phoenix2')
WORKSPACE = WORK / 'am5'
DISPLAY = ('value', 'reference')


def address(cell):
    match = re.fullmatch(r'([A-Z]+)([1-9]\d*)', cell)
    require(match, f'无效坐标 {cell}')
    return match[1], int(match[2])


def relationships(z, owner):
    directory, name = posixpath.split(owner)
    entries = ET.fromstring(z.read(posixpath.join(directory, '_rels', name + '.rels')))
    result = {}
    for item in entries:
        rid, dest, kind = item.get('Id'), item.get('Target'), item.get('Type').split('/')[-1]
        require(rid and rid not in result and dest, f'关系缺失或重复 {owner}')
        if item.get('TargetMode') == 'External':
            require(kind == 'hyperlink', f'意外外部关系 {owner}')
        else:
            dest = posixpath.normpath(posixpath.join(directory, dest))
            require(kind != 'hyperlink' and dest.startswith('xl/') and '\\' not in dest
                    and dest in z.NameToInfo, f'越界或缺失的部件 {owner} {rid}')
        result[rid] = (kind, dest)
    return result


def part(refs, kind, rid=''):
    # Anonymous lookups are restricted to singleton parts identified by their type.
    if kind in ('worksheet', 'drawing', 'hyperlink'):
        require(rid, f'未指定关系 {kind}')
    parts = [dest for key, (role, dest) in refs.items() if role == kind and (not rid or key == rid)]
    require(len(parts) == 1, f'缺失或重复关系 {kind} {rid}')
    return parts[0]


def sheets(z, profiles):
    book = 'xl/workbook.xml'
    refs = relationships(z, book)
    tabs = ET.fromstring(z.read(book)).findall('./{*}sheets/{*}sheet')
    require([t.get('name') for t in tabs] == [profiles[p]['sheet'] for p in PROFILES],
            '工作表顺序或名称变化')
    paths = [part(refs, 'worksheet', t.get(REL+'id')) for t in tabs]
    require(len(set(paths)) == len(PROFILES), '工作表映射重复')
    return dict(zip(PROFILES, paths)), refs


def strike(style, fallback=False):
    prop = style.find('{*}strike') if style is not None else None
    return fallback if prop is None else prop.get('val', '1') not in ('0', 'false', 'off')


def rich_value(item, default=False):
    runs = []
    for r in item.findall('{*}r') or [item]:
        value = r.findtext('{*}t', '')
        deleted = strike(r.find('{*}rPr'), default)
        if runs and runs[-1]['strike'] == deleted:
            runs[-1]['text'] += value
        else:
            runs.append(dict(text=value, strike=deleted))
    original = ''.join(r['text'] for r in runs)
    return original, runs if any(r['strike'] for r in runs) else []


def values(sheet, strings, styles):
    cells, present, hidden, runs = {}, set(), set(), {}
    for row in sheet.findall('./{*}sheetData/{*}row'):
        r = int(row.get('r'))
        if row.get('hidden') in ('1', 'true'):
            hidden.add(r)
        for cell in row.findall('{*}c'):
            addr, kind = cell.get('r'), cell.get('t', 'n')
            require(addr not in present and address(addr)[1] == r, f'重复或错行 {addr}')
            present.add(addr)
            require(cell.find('{*}f') is None, f'禁止执行公式 {addr}')
            raw = cell.findtext('{*}v')
            if raw is None and kind != 'inlineStr':
                continue
            struck = styles[int(cell.get('s', 0))]
            if kind in ('s', 'inlineStr'):
                node = strings[int(raw)] if kind == 's' else cell.find('{*}is')
                value, fragments = rich_value(node, struck)
                if fragments:
                    runs[addr] = fragments
            else:
                require(kind == 'n' and not struck, f'未解释的类型或删除线 {addr}')
                value = float(raw)
                require(math.isfinite(value), f'非有限数值 {addr}')
                if value.is_integer():
                    value = int(value)
            if str(value).strip():
                cells[addr] = value
    return cells, present, hidden, runs


def check_layout(fields, spec, cells):
    counts = spec['counts']
    visible = [f for f in fields if f['role'] in DISPLAY]
    require(len(fields) == len({f['key'] for f in fields}) == counts['columns']
            and len(visible) == counts['fields'] and len({f['group'] for f in visible}) == 13, '列定义异常')
    for i, f in enumerate(fields, 1):
        a, b = divmod(i - 1, 26)
        col = (chr(64+a) if a else '') + chr(65+b)
        require(f['i'] == i and f['col'] == col and all(h in spec['anchors'] for h in f['headers']),
                f'列次序或表头错误 {col}')
    for addr, value in spec['anchors'].items():
        require(cells.get(addr) == value, f'{spec["sheet"]}!{addr} 表头或边界不符')


def collect(z, name, profile, spec, fields, strings, styles):
    sheet = ET.fromstring(z.read(name))
    refs = relationships(z, name)
    drawing = sheet.find('{*}drawing')
    require(drawing is not None, f'{profile} 绘图层缺失')
    part(refs, 'drawing', drawing.get(REL + 'id'))
    cells, present, hidden, fragments = values(sheet, strings, styles)
    check_layout(fields, spec, cells)
    end = spec['count'] + 11
    bottom = fields[-1]['col'] + str(end)
    require(sheet.find('{*}dimension').get('ref') == 'A1:' + bottom and spec['range'] == 'A12:' + bottom,
            f'{profile} 范围变化')
    merges = sheet.findall('./{*}mergeCells/{*}mergeCell')
    require(all(address(m.get('ref').split(':')[-1])[1] < 12 for m in merges), '数据区出现合并单元格')

    comments, links = {}, {}
    notes = ET.fromstring(z.read(part(refs, 'comments')))
    for c in notes.findall('.//{*}comment'):
        addr = c.get('ref')
        require(addr not in comments, f'重复批注 {addr}')
        comments[addr] = text(c)
    for h in sheet.findall('./{*}hyperlinks/{*}hyperlink'):
        addr = h.get('ref')
        require(addr not in links, f'重复链接 {addr}')
        links[addr] = part(refs, 'hyperlink', h.get(REL + 'id'))
    columns = {f['col']: f for f in fields}
    for addr in cells.keys() | comments.keys() | links.keys():
        col, row = address(addr)
        require(col in columns and row <= end, f'范围外单元格 {addr}')
        if row >= 12 and addr in links:
            require(columns[col]['role'] == 'reference', f'非资料列含链接 {addr}')

    headers = {}
    for addr, value in comments.items():
        col, row = address(addr)
        if 5 <= row < 12 and value.strip():
            key = 'displayport' if addr in ('AZ5', 'AY5') else columns[col]['key']
            headers.setdefault(key, []).append(dict(cell=addr, text=value))
    metadata = {k: spec[k] for k in ('layout', 'sheet', 'range', 'asOf', 'count', 'hint')}
    metadata['headers'] = headers
    rows, blanks, empty, extra = [], {}, [], []
    for r in range(12, end+1):
        raw, ns, runs, aux, targets = {}, {}, {}, {}, {}
        for f in fields:
            key, role, addr = f['key'], f['role'], f['col'] + str(r)
            value = cells.get(addr)
            if addr in comments:
                if comments[addr].strip():
                    ns[key] = [dict(cell=addr, text=comments[addr])]
                else:
                    empty.append(addr)
            if role == 'separator':
                require(value == '+', addr)
            elif role == 'image':
                require(value is None, f'图片位置含值 {addr}')
            elif role == 'spacer':
                if value is not None:
                    aux[addr] = value
                    extra.append(addr)
            else:
                require(role in DISPLAY, f'未知列类型 {addr}')
                if value is None:
                    blanks[addr] = '空白' if addr in present else '不存在'
                if addr in fragments:
                    runs[key] = fragments[addr]
                if role == 'reference':
                    label, body = inline(value or '')
                    require(body is None or (body and addr not in links), f'正文与关系冲突 {addr}')
                    if addr in links or body:
                        targets[key] = dict(url=links.get(addr, body), source='inline' if body else 'relation')
                    value = label or None
                raw[key] = value
        b = dict(profile=profile, row=r, raw=raw, notes=ns, links=targets)
        if runs:
            b['runs'] = runs
        if aux:
            b['auxiliary'] = aux
        rows.append(b)
    counts = dict(hidden=sum(12 <= r <= end for r in hidden), columns=len(fields),
                  fields=len(rows[0]['raw']), merges=len(merges), values=sum(address(a)[1] >= 12 for a in cells),
                  blanks=len(blanks), auxiliary=len(extra), comments=sum(address(a)[1] >= 12 for a in comments),
                  nonempty=sum(len(b['notes']) for b in rows), struck=sum(len(b.get('runs', {})) for b in rows),
                  links=[sum(f['col'] + str(r) in links for r in range(12, end+1))
                         for f in fields if f['role'] == 'reference'],
                  inline=sum(l['source'] == 'inline' for b in rows for l in b['links'].values()),
                  chipsets=Counter(b['raw']['chipset'] for b in rows),
                  slots=Counter(str(b['raw']['dimm_slots']) for b in rows))
    return metadata, rows, dict(counts=counts, blanks=blanks, emptyComments=empty, auxiliary=extra)


def extract(path, folder, out=WORKSPACE):
    base, layouts = load(folder/'baseline.json'), load(folder/'fields.json')
    sha = digest(path)
    audit = dict(sha256=sha, profiles={})
    result = dict(sha256=sha, profiles={}, rows=[])
    try:
        with ZipFile(path) as z:
            require(len(z.namelist()) == len(set(z.namelist())), '重复部件')
            mapping, refs = sheets(z, base['profiles'])
            strings = ET.fromstring(z.read(part(refs, 'sharedStrings')))
            formats = ET.fromstring(z.read(part(refs, 'styles')))
            fonts = [strike(f) for f in formats.find('{*}fonts')]
            styles = [fonts[int(f.get('fontId', 0))] for f in formats.find('{*}cellXfs')]
            for profile, name in mapping.items():
                spec = base['profiles'][profile]
                meta, rows, checks = collect(z, name, profile, spec, layouts[spec['layout']], strings, styles)
                audit['profiles'][profile] = checks
                result['profiles'][profile] = meta
                result['rows'].extend(rows)
        for profile, details in audit['profiles'].items():
            require(details['counts'] == base['profiles'][profile]['counts'], f'{profile} 计数改变')
        require(sha == base['sha256'] == digest(path), '原表版本变化')
    except Exception as err:
        audit['error'] = str(err)
        raise
    finally:
        save(out/'audit.json', audit)
    result['audit'] = digest(out/'audit.json')
    save(out/'candidate.json', result)
    print('三表抽取完成，候选摘要', digest(out/'candidate.json'))


def identity(row):
    def fold(value):
        return ' '.join(unicodedata.normalize('NFKC', value).lower().split())
    return [row['profile']] + [fold(row['raw'][key]) for key in ('chipset', 'form_factor', 'brand', 'model')]


def assign(rows, registry, decisions):
    # Build the retirement set after all profiles have been matched.
    records = {b['id']: b for b in registry['items']}
    owners = {tuple(k): b['id'] for b in registry['items'] for k in b['keys']}
    require(len(records) == len(registry['items']) and len(owners) == sum(len(b['keys']) for b in records.values()),
            '注册表重复身份')
    first = not records and registry['next'] == 1
    used = set()
    retired = {p: set() for p in PROFILES}
    for row in rows:
        p = row['profile']
        k = identity(row)
        require(all(k), '身份字段缺失')
        bid = owners.get(tuple(k))
        if not bid:
            action = decisions[p]['identity'].get(str(row['row']))
            if action == 'new' or (first and decisions[p]['identity'].get('initial')):
                bid = f"am5-{registry['next']:06d}"
                require(bid not in records and registry['next'] <= 999999, 'ID 不可复用')
                registry['next'] += 1
                records[bid] = dict(id=bid, keys=[], active=True)
            else:
                require(action in records and records[action]['keys'][0][0] == p,
                        f'{p}!D{row["row"]} 需要明确新增或同表更名')
                bid = action
            records[bid]['keys'].append(k)
            owners[tuple(k)] = bid
        require(records[bid]['active'] and bid not in used, f'停用或冲突身份 {bid}')
        used.add(bid)
        row['id'] = bid
    for bid, item in records.items():
        if item['active'] and bid not in used:
            retired[item['keys'][0][0]].add(bid)
            item['active'] = False
    for p, ids in retired.items():
        approved = set(decisions[p]['retired'])
        require(ids <= approved and all(bid in records and not records[bid]['active']
                and records[bid]['keys'][0][0] == p for bid in approved), f'{p} 停用名单不匹配')
    registry['items'] = list(records.values())


def purpose(key):
    return 'product' if key == 'product_page' else 'review' if key.startswith('review_') else 'manual'


def approved_url(url, key, hosts):
    parsed = urlsplit(url)
    use = purpose(key)
    require(url.startswith('https://') and parsed.netloc in hosts[use] and not parsed.username
            and not parsed.password and (not parsed.port or (use == 'manual' and parsed.port == 8443))
            and not re.search(r'[\s\\<>"\x00-\x1f\x7f]', url)
            and not re.search(r'[\x00-\x1f\x7f]', unquote(url)), '资料地址未核准')
    if use == 'review':
        require(re.fullmatch(r'/(video/BV\w+|read/cv\d+)/?', parsed.path), '评测链接路径异常')
        return parsed._replace(query='', fragment='').geturl()
    return url


def apply_review(candidate, base, layouts, review):
    held = {}
    for profile in PROFILES:
        meta = candidate['profiles'][profile]
        rules = review['profiles'][profile]
        fields = {f['key']: f for f in layouts[meta['layout']]}
        alerts, decisions = set(), rules['decisions']
        references = set()
        for b in candidate['rows']:
            if b['profile'] != profile:
                continue
            r = str(b['row'])
            b['issues'] = {}
            for k in b['raw']:
                addr = fields[k]['col'] + r
                event = addr + '+参数'
                if event in decisions:
                    alerts.add(event)
                    b['issues'][k] = decisions[event]
                if k not in b['links']:
                    continue
                link = b['links'][k]
                references.add(addr)
                event = addr + '+地址'
                fingerprint = hashlib.sha256(link['url'].encode()).hexdigest()
                if event in decisions:
                    alerts.add(event)
                    held[profile + '!' + addr] = dict(sha256=fingerprint, reason=decisions[event])
                    b['issues'][k] = decisions[event]
                    del b['links'][k]
                else:
                    require(link['source'] == 'relation' and rules['links'].get(addr) == fingerprint,
                            f'{profile}!{addr} 未审核链接')
                    link['url'] = approved_url(link['url'], k, base['hosts'])
            for addr, value in b.pop('auxiliary', {}).items():
                event = addr + '+附注'
                alerts.add(event)
                decision = decisions[event]
                key, status = decision['key'], decision['status']
                require(key is None or key in b['raw'], f'附注归属异常 {addr}')
                require(status == 'unknown' or (status == 'duplicate' and b['raw'][key] == value),
                        f'不能合并不同原值 {addr}')
                b.setdefault('supplements', []).append(dict(sheet=meta['sheet'], cell=addr,
                    text=str(value), key=key, status=status))
                if status == 'unknown':
                    b['issues'][key or fields_by_col(fields, addr)] = decision['reason']
            visible = {k: v for k, v in b.items() if k != 'links'}
            require(not re.search(r'[\w.+-]+@[\w.-]+\.\w+|file://|https?://|(?:/mnt|/home)/',
                                  json.dumps(visible, ensure_ascii=False), re.I), f'{profile} 第 {r} 行需脱敏')
        require(set(decisions) == alerts and all(decisions.values()), f'{profile} 决定与坐标不符')
        require(set(rules['links']) == {a for a in references if a+'+地址' not in decisions},
                f'{profile} 资料审核不完整')
    return held


def fields_by_col(fields, addr):
    return next(f['key'] for f in fields.values() if f['col'] == address(addr)[0])


def approve(folder, out=WORKSPACE):
    base, layouts = load(folder/'baseline.json'), load(folder/'fields.json')
    review = load(folder/'review.json')
    source = load(out/'candidate.json')
    audit = load(out/'audit.json')
    require(digest(out/'candidate.json') == review['candidate']
            and source.pop('audit') == digest(out/'audit.json') and 'error' not in audit
            and source['sha256'] == base['sha256'] == audit['sha256']
            and digest(folder/'fields.json') == review['fields']
            and digest(folder/'baseline.json') == review['baseline']
            and all(audit['profiles'][p]['counts'] == base['profiles'][p]['counts'] for p in PROFILES),
            '审核基准或候选输入变化')
    source['attribution'] = base['attribution']
    ids = folder/'identities.json'
    require(ids.exists() or not (folder/'source.json').exists(), '已有数据不可丢失身份注册表')
    registry = load(ids) if ids.exists() else dict(next=1, items=[])
    assign(source['rows'], registry, review['profiles'])
    held = apply_review(source, base, layouts, review)
    for edit in load(folder/'overrides.json')['edits']:
        if 'beforeSha256' in edit:
            index = edit['profile'] + '!' + edit['cell']
            require(held[index]['sha256'] == edit['beforeSha256'], f'{index} 旧地址已变化')
    # Preview the reviewed outputs before replacing any approved file.
    files = {'source.json': source, 'identities.json': registry, 'held-links.json': held}
    for name, obj in files.items():
        save(out/'approved'/name, obj)
    sha = digest(out/'approved/source.json')
    print('核对副本', out/'approved', 'source 摘要', sha)
    require(review.get('source') == sha, '请核对副本并在 review.json 固定 source 摘要')
    for name, obj in files.items():
        save(folder/name, obj)
    print('已批准', len(source['rows']), '条，隔离地址', len(held))
