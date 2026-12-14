"""Read and verify the three reviewed AM5 drawing layers. Never assign targets."""
import re
from collections import Counter
from pathlib import Path
from xml.etree import ElementTree as ET

from am5_import import PROFILES, part, relationships, sheets
from codec import sha
from import_xlsx import REL, digest, load, require


def point(anchor, which):
    node = anchor.find('{*}' + which)
    require(node is not None, '缺少图片锚点')
    coordinates = [int(node.findtext('{*}' + key, '-1')) for key in ('col', 'colOff', 'row', 'rowOff')]
    require(min(coordinates) >= 0, '锚点数值异常')
    return coordinates


def layer(z, sheet, profile, fields, ids, policy):
    drawings = ET.fromstring(z.read(sheet)).findall('{*}drawing')
    require(len(drawings) == 1, '工作表绘图层变化 ' + profile)
    path = part(relationships(z, sheet), 'drawing', drawings[0].get(REL + 'id'))
    refs = relationships(z, path)
    nodes, shapes = [], 0
    for anchor in ET.fromstring(z.read(path)):
        pics = anchor.findall('.//{*}blip')
        if not pics:
            require(anchor.find('{*}sp') is not None and anchor.find('{*}pic') is None,
                    '未识别的绘图对象 ' + profile)
            shapes += 1
            continue
        rid = pics[0].get(REL + 'embed')
        require(len(pics) == 1 and rid and not pics[0].get(REL + 'link'), '异常图片关系')
        name = part(refs, 'image', rid)
        require(re.fullmatch(r'xl/media/image[1-9][0-9]*[.](png|jpeg)', name), '非预期图片路径')
        start, end = point(anchor, 'from'), point(anchor, 'to')
        col, row = start[0], start[2] + 1
        require(col <= end[0] < len(fields) and start[2] <= end[2], '锚点范围异常')
        letter = fields[col]['col']
        role = policy['roles'].get(letter) if row >= 12 else None
        require(row < 12 or (row in ids and role), '图片位置未登记')
        # A hidden row can produce a very long extent. Keep both coordinates for review.
        nodes.append(dict(profile=profile, drawing=path, ordinal=len(nodes) + 1,
                          start=start, end=end, ref=f'{letter}{row}', id=ids.get(row),
                          role=role, file=name))
    data = [n for n in nodes if n['role']]
    require(shapes == 1 and len(nodes) == policy['count'] and len(nodes) - len(data) == 32
            and Counter(fields[n['start'][0]]['col'] for n in data) == policy['positions']
            and len({n['file'] for n in data}) == policy['files'], '绘图层数量变化 ' + profile)
    return nodes


def inspect_drawings(z, folder, policy):
    source, layouts = load(folder / 'source.json'), load(folder / 'fields.json')
    require(len(z.namelist()) == len(z.NameToInfo), '重复的工作簿部件')
    tabs, _ = sheets(z, source['profiles'])
    items = []
    for profile in PROFILES:
        spec = source['profiles'][profile]
        ids = {r['row']: r['id'] for r in source['rows'] if r['profile'] == profile}
        require(set(ids) == set(range(12, 12 + spec['count'])), '工作表行号变化')
        items.extend(layer(z, tabs[profile], profile, layouts[spec['layout']], ids, policy['profiles'][profile]))
    names = {n for n in z.namelist() if n.startswith('xl/media/') and not n.endswith('/')}
    files = {n['file'] for n in items if n['role']}
    headers = {n['file'] for n in items if not n['role']}
    require(len({n['drawing'] for n in items}) == 3 and len(items) == 774
            and names == files | headers and len(headers) == 31 and len(files) == 288
            and Counter(Path(n).suffix for n in names) == {'.jpeg': 5, '.png': 314}, '媒体清单变化')
    originals = {name: sha(z.read(name)) for name in names}
    require(len({originals[n] for n in files}) == 288, '数据区原图去重数量变化')
    grouped = Counter((n['profile'], n['ref']) for n in items)
    for n in items:
        n['original'] = originals[n['file']]
        reasons = []
        if not n['role']:
            reasons.append('表头')
        if grouped[(n['profile'], n['ref'])] > 1:
            reasons.append('多图重叠')
        if n['start'][2] != n['end'][2]:
            reasons.append('跨行')
        n['reason'] = '、'.join(reasons)
    return items, files


def verify_review(candidates, manifest, rows, thumbs, staged):
    """Match each reviewed result against an independently decoded source position."""
    pending = {(a['profile'], a['ordinal']): a for a in candidates}
    require(len(pending) == len(candidates), '重复的来源位置')
    profiles = {r['id']: r['profile'] for r in rows}
    targets, checked = set(), {}
    for group in ('items', 'omitted'):
        for p in manifest[group]:
            source = pending.pop((p['profile'], p['ordinal']), None)
            require(source and p['reason'].strip(), '复核重复或缺少结论')
            for key, value in source.items():
                if key == 'reason' or (group == 'omitted' and key in ('rgba', 'thumb', 'large')):
                    continue
                require(p.get(key) == value and key in p, '原始位置或内容已变化 ' + source['ref'])
            if group == 'omitted':
                require('target' not in p and 'large' not in p and 'thumb' not in p, '省略项含图或目标')
                continue
            key = p['target'], p['role']
            require(p['role'] in ('board', 'rear_io') and profiles.get(p['target']) == p['profile']
                    and key not in targets, '跨表、非主板或重复目标 ' + p['ref'])
            targets.add(key)
            for variant, directory in (('thumb', thumbs), ('large', staged)):
                v = p[variant]
                path = directory / v['file']
                if path in checked:
                    require(v == checked[path], '共用图片元数据不符')
                    continue
                require(re.fullmatch('[0-9a-f]{64}', v['sha256']) and v['file'] == v['sha256'][:24] + '.webp'
                        and path.resolve() == path.absolute() and path.is_file()
                        and path.stat().st_nlink == 1 and digest(path) == v['sha256'], '变体不符 ' + v['file'])
                if variant == 'large':
                    require(path.stat().st_size <= 16_777_216 and v['w'] * v['h'] <= 16_777_216, '大图超限')
                else:
                    require(v['w'] <= min(360, p['large']['w']) and v['h'] <= min(320, p['large']['h']),
                            '缩略图超限')
                checked[path] = v
    require(not pending, '复核遗漏')
