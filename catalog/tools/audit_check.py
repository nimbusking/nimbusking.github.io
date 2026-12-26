#!/usr/bin/env python3
"""核对主板数据审核的产出是否完整、引文是否真实，并生成变更清单 changes.md。不判断结论对错。

规则见 openspec/changes/archive/2026-12-25-audit-motherboard-data/design.md。
"""
import argparse, hashlib, json, random, re, sys
from collections import Counter
from pathlib import Path
from urllib.parse import urlparse

BASELINE = {
    'lga1700': ('9b7fae36a2ebb7c781d9bf5fafe40f22ce04f20a444e988ed936accab926c78a', 479),
    'am5': ('7857e24d5f2014c895d284a5d9333c5445c74ed928d6164c1a2a4de4ccad66e8', 339),
    'lga1851': ('15a329db4a6d72521bd14746c511cbc3473b2580b2f7aabb0a82ed7dd89e85f1', 353),
}
# 有数据时必须逐条核对的字段。
KEYS = ['chipset', 'form_factor', 'board_size', 'memory_type', 'dimm_slots', 'pcie_x16_count', 'pcie_x16_generations',
        'pcie_x16_bandwidth', 'pcie4_x4', 'pcie3_x4', 'pcie4_x1', 'pcie3_x1', 'pcie_layout', 'sata_count', 'm2_count',
        'm2_layout', 'wifi', 'ethernet', 'audio_jacks', 'spdif', 'audio_codec_dac', 'displayport', 'hdmi', 'usb_c_video',
        'vga', 'rear_usb_total', 'rear_usb_c', 'rear_usb_a_10g', 'rear_usb_a_5g', 'rear_usb_a_480m', 'front_usb_c',
        'product_page', 'manual_en', 'manual_zh_cn']
# 主观意见和评测不核对也不补充。
SKIP = {'brand', 'model', 'tier', 'pair_7950x', 'review_listed', 'review_1', 'review_2', 'review_3'}
UNKNOWN = {'wifi': 'wifi', 'pcb_layers': 'pcb_layers', 'sata_count': 'sata_count', 'bclk': 'bclk_generator'}
OFFICIAL = ('asus.com', 'asus.com.cn', 'msi.com', 'msi.cn', 'gigabyte.com', 'gigabyte.cn', 'aorus.com', 'asrock.com',
            'asrockchina.com.cn', 'asrockchina.cn', 'asrockrack.com', 'biostar.com.tw', 'biostar.cn', 'colorful.cn',
            'maxsun.com', 'maxsun.com.cn', 'nzxt.com', 'evga.com', 'galax.com', 'szgalaxy.com', 'onda.cn',
            'sapphiretech.com', 'ecs.com.tw', 'jginyue.com.cn', 'biostar.com.cn', 'www.datocms-assets.com', 'intel.com', 'intel.cn', 'amd.com',
            '33095899.s21i.faiusr.com')  # 尔英官网 erying.cc 的专用图片主机，2026-12-25 人工核实过规格图
KINDS = {'official-page', 'official-manual', 'search-summary'}
squash = lambda s: re.sub(r'\s+', '', s).casefold()
digest = lambda b: hashlib.sha256(b).hexdigest()


def blanks(shown, normalized):
    """没有有效数据、需要尝试补充的字段。"""
    out = {k for k, v in shown.items() if v is None or str(v).strip().strip('*').casefold() in ('', '?', 'n/a', 'tbd', 'unknown', '未知')}
    for name, key in UNKNOWN.items():
        value = normalized.get(name)
        if key in shown and (value.get('status') if isinstance(value, dict) else value) == 'unknown':
            out.add(key)
    return out - SKIP


def check(folder, baseline, platform, partial=False):
    errors, cache = [], {}
    fail = lambda where, why: errors.append(f'{where}  {why}')
    raw = baseline.read_bytes()
    sha, count = BASELINE[platform]
    if digest(raw) != sha:
        return ['基线文件摘要不符'], {}
    boards = {}
    for b in json.loads(raw)['boards']:
        shown = dict(b['raw'])
        shown.update({k: e['value'] for k, e in (b.get('edits') or {}).items()})
        boards[b['id']] = (shown, b['normalized'])
    assert len(boards) == count
    gaps = {bid: blanks(*b) for bid, b in boards.items()}
    lines = lambda name: [json.loads(x) for x in (folder / name).read_text('utf-8').splitlines() if x.strip()]

    evidence = {}
    for e in lines('evidence.jsonl'):
        eid = e.get('eid')
        if not eid or eid in evidence:
            fail(eid, '资料编号缺失或重复')
            continue
        evidence[eid] = e
        host = urlparse(e.get('url', '')).hostname or ''
        if e.get('kind') not in KINDS:
            fail(eid, '资料类型无效')
        elif e['kind'] != 'search-summary' and not any(host == h or host.endswith('.' + h) for h in OFFICIAL):
            fail(eid, '不是登记的厂商域名 ' + host)
        if not re.match(r'\d{4}-\d\d-\d\dT', str(e.get('fetched_at'))):
            fail(eid, '缺少获取时间')
        for name, key in (('file', 'sha256'), ('text', 'text_sha256')):
            path = (folder / str(e.get(name))).resolve()
            if not path.is_relative_to(folder.resolve()) or not path.is_file():
                fail(eid, '资料不存在 ' + str(e.get(name)))
            else:
                data = path.read_bytes()
                if digest(data) != e.get(key):
                    fail(eid, '资料摘要不符 ' + name)
                if name == 'text':
                    cache[eid] = squash(data.decode('utf-8', 'replace'))

    def quoted(where, eid, quote):
        if eid not in evidence:
            fail(where, '引用了未登记的资料')
        elif not isinstance(quote, str) or not squash(quote):
            fail(where, '缺少引文')
        elif squash(quote) not in cache.get(eid, ''):
            fail(where, '引文不在资料中：' + quote[:60])

    seen, pending, status = set(), set(), Counter()
    picked = {'match': [], 'filled': [], 'absent': []}
    for c in lines('coverage.jsonl'):
        bid = c.get('id')
        if bid not in boards or bid in seen:
            fail(bid, '未知或重复的记录')
            continue
        seen.add(bid)
        shown, fields, judged = boards[bid][0], c.get('fields', {}), False
        keys = {k for k in KEYS if k in shown} | gaps[bid]
        if set(fields) != keys:
            fail(bid, '字段不全或多余 ' + ','.join(sorted(set(fields) ^ keys)))
        for k, f in fields.items():
            where, state, empty = f'{bid}.{k}', f.get('status'), k in gaps[bid]
            status[state] += 1
            if state in picked:
                picked[state].append(where)
            if state in (('filled', 'absent') if empty else ('match', 'mismatch', 'unverified')):
                if state in ('unverified', 'absent'):
                    if not f.get('reason') or len(set(f.get('tried') or [])) < 2:
                        fail(where, '须写原因和至少两个查过的来源')
                else:
                    judged = True
                    quoted(where, f.get('eid'), f.get('quote'))
                    if state != 'match':
                        pending.add((bid, k))
            else:
                fail(where, f'结论 {state} 不适用于' + ('空缺字段' if empty else '已有数据的字段'))
        if judged:
            quoted(bid + ' 型号', c.get('model_eid'), c.get('model_quote'))
    if not partial and len(seen) != count:
        fail(platform, f'只覆盖 {len(seen)} / {count} 条')

    reported, level = set(), Counter()
    for f in json.loads((folder / 'findings.json').read_text('utf-8')):
        bid, k = f.get('id'), str(f.get('key'))
        where = f'{bid}.{k} 问题'
        if bid not in boards or (bid, k) in reported:
            fail(where, '未知记录或重复上报')
            continue
        reported.add((bid, k))
        norm = k.startswith('normalized.')
        source, name = (boards[bid][1], k[11:]) if norm else (boards[bid][0], k)
        if name not in source:
            fail(where, '字段不存在')
        elif source[name] != f.get('before'):
            fail(where, 'before 与基线不一致')
        fill = k in gaps[bid]
        if f.get('type') != ('fill' if fill else 'error'):
            fail(where, 'type 应为 ' + ('fill' if fill else 'error'))
        if fill and (bid, k) not in pending:
            fail(where, '补充项在覆盖结果中不是 filled')
        if fill and f.get('confidence') != 'confirmed':
            fail(where, '没有厂商原文支持的内容不能补充，应标 absent')
        if 'after' not in f or f['after'] == f.get('before') or not f.get('reason'):
            fail(where, '缺少建议值或原因')
        conf = f.get('confidence')
        level[f"{f.get('type')}/{conf}/{f.get('severity')}"] += 1
        if conf not in ('confirmed', 'likely', 'uncertain') or f.get('severity') not in ('filter', 'display', 'detail'):
            fail(where, '可信度或严重程度无效')
        if conf == 'confirmed' or fill:
            if f.get('after') is None:
                fail(where, '已确认的问题和补充项须给出建议值')
            if conf == 'confirmed' and evidence.get(f.get('eid'), {}).get('kind') == 'search-summary':
                fail(where, '搜索摘要不能支持 confirmed')
        if conf != 'uncertain' or f.get('eid'):
            quoted(where, f.get('eid'), f.get('quote'))
    for bid, k in sorted(pending - reported):
        fail(f'{bid}.{k}', '不一致或已补充，但问题清单中没有对应条目')
    if not partial and not (folder / 'report.md').is_file():
        fail(platform, '缺少 report.md')

    # 供人工审阅的变更清单，由脚本从产出生成，避免另写一份而对不上。
    cell = lambda v: '空' if v in (None, '') else str(v).replace('\n', ' / ').replace('|', '｜')
    rows = [f"| {f.get('id')} | {cell(boards[f['id']][0]['model'])} | {f.get('type')} | {f.get('key')} | {cell(f.get('before'))} | {cell(f.get('after'))} | {f.get('confidence')} | {cell(f.get('reason'))} | {cell(f.get('quote'))} | {evidence.get(f.get('eid'), {}).get('url', '')} |"
            for f in json.loads((folder / 'findings.json').read_text('utf-8')) if f.get('id') in boards]
    (folder / 'changes.md').write_text('\n'.join([
        f'# {platform} 变更清单', '', '| 编号 | 型号 | 类型 | 字段 | 改前 | 改后 | 可信度 | 原因 | 厂商原文 | 来源 |',
        '| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |', *rows, '']), 'utf-8')

    # 抽样由产出内容决定，提交前无法挑选，改动产出后名单随之变化。
    seed = digest(b''.join((folder / n).read_bytes() for n in ('evidence.jsonl', 'coverage.jsonl', 'findings.json')))
    rng = random.Random(seed)
    sample = [f'{s}  {x}' for s, n in (('match', 30), ('filled', 30), ('absent', 15))
              for x in rng.sample(sorted(picked[s]), min(n, len(picked[s])))]
    return errors, {'记录': len(seen), '资料': len(evidence), '字段结论': dict(status), '问题': dict(level), '产出摘要': seed, '抽样': sample}


def main():
    work = Path(__file__).resolve().parents[1] / '.work/audit'
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--platform', required=True, choices=BASELINE)
    p.add_argument('--partial', action='store_true', help='试做时允许记录不全')
    a = p.parse_args()
    try:
        errors, info = check(work / a.platform, work / 'baseline' / (a.platform + '.json'), a.platform, a.partial)
    except (OSError, ValueError) as e:
        sys.exit(f'产出文件缺失或格式错误：{e}')
    for k, v in info.items():
        print(k, v if not isinstance(v, list) else '\n  ' + '\n  '.join(v))
    for e in errors[:50]:
        print('✗', e)
    if errors:
        sys.exit(f'未通过，共 {len(errors)} 处')
    print('试做格式通过' if a.partial else '完整性检查通过，可以交付验收')


if __name__ == '__main__':
    main()
