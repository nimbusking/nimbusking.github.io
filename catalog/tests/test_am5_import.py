"""AM5 importer fixtures run without the source workbook or an image decoder."""
import copy
import io
import sys
import unittest
from pathlib import Path
from xml.etree import ElementTree as ET
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT/'tools'))
from am5_import import (PROFILES, REL, approved_url, assign, check_layout, digest, identity, load,
                        part, sheets, values)

folder = ROOT/'platforms/am5'
fields = load(folder/'fields.json')
base = load(folder/'baseline.json')
review = load(folder/'review.json')
source = load(folder/'source.json')
ids = load(folder/'identities.json')


def workbook(tabs, target='sheet1.xml'):
    stream = io.BytesIO()
    with ZipFile(stream, 'w') as z:
        z.writestr('xl/workbook.xml', '<workbook xmlns:r="' + REL[1:-1] + '"><sheets>' +
                   ''.join(f'<sheet name="{base["profiles"][p]["sheet"]}" r:id="rId{i}"/>'
                           for i, p in enumerate(tabs, 1)) + '</sheets></workbook>')
        z.writestr('xl/_rels/workbook.xml.rels', '<Relationships>' +
                   ''.join(f'<Relationship Id="rId{i}" Type="worksheet" Target="{t}"/>'
                           for i, t in enumerate([target, 'sheet2.xml', 'sheet3.xml'], 1)) + '</Relationships>')
        for i in range(1, 4):
            z.writestr(f'xl/sheet{i}.xml', '<worksheet/>')
    return ZipFile(stream)


class AM5Import(unittest.TestCase):
    def test_sheet_relationships(self):
        with workbook(PROFILES) as z:
            paths, _ = sheets(z, base['profiles'])
            self.assertEqual(paths['phoenix2'], 'xl/sheet3.xml')
        with self.assertRaises(ValueError):
            part({'rId1': ('worksheet', 'xl/sheet1.xml')}, 'worksheet', None)
        for tabs in (PROFILES[:-1], PROFILES[::-1]):
            with workbook(tabs) as z, self.assertRaises(ValueError):
                sheets(z, base['profiles'])
        for target in ('../../escape.xml', 'sheet2.xml', 'https://foreign.invalid/sheet1.xml'):
            with workbook(PROFILES, target) as z, self.assertRaises(ValueError):
                sheets(z, base['profiles'])

    def test_layout(self):
        for p in PROFILES:
            spec = base['profiles'][p]
            fs = fields[spec['layout']]
            check_layout(fs, spec, spec['anchors'])
            with self.assertRaises(ValueError):
                check_layout(fs, spec, {**spec['anchors'], 'A9': '移动'})
            with self.assertRaises(ValueError):
                check_layout([fs[1], fs[0], *fs[2:]], spec, spec['anchors'])

    def test_preserve_runs_and_sparse_values(self):
        fixture = """<worksheet><sheetData><row r="19" hidden="1">
          <c r="A19"/><c r="C19"><v>0</v></c>
          <c r="D19" t="inlineStr" s="1"><is><t>旧值</t></is></c>
          <c r="AF19" t="s"><v>0</v></c></row></sheetData></worksheet>"""
        strings = ET.fromstring("""<sst><si><r><t>x8/x4</t></r><r><rPr><strike/></rPr>
                              <t>删除</t></r><r><rPr><strike val="0"/></rPr><t>*</t></r></si></sst>""")
        v, present, hidden, runs = values(ET.fromstring(fixture), strings, [False, True])
        self.assertEqual(v, {'C19': 0, 'D19': '旧值', 'AF19': 'x8/x4删除*'})
        self.assertEqual(hidden, {19})
        self.assertIn('A19', present)
        self.assertNotIn('B19', present)
        self.assertTrue(runs['D19'][0]['strike'])
        self.assertEqual([r['strike'] for r in runs['AF19']], [False, True, False])
        with self.assertRaisesRegex(ValueError, '公式'):
            values(ET.fromstring(fixture.replace('<v>0</v>', '<f>1+1</f><v>2</v>')), strings, [False, True])

    def test_snapshot(self):
        for key in ('source', 'fields', 'baseline'):
            self.assertEqual(digest(folder/(key+'.json')), review[key])
        self.assertEqual(source['sha256'], base['sha256'])
        held = load(folder/'held-links.json')
        self.assertEqual(len(held), 42)
        self.assertIn('raphael!BW20', held)
        self.assertIn('raphael!BW58', held)
        self.assertNotIn('http', str(held))
        for p, count, values_count in zip(PROFILES, [149, 95, 95], [10411, 6167, 6167]):
            spec = base['profiles'][p]
            rows = [r for r in source['rows'] if r['profile'] == p]
            self.assertEqual([b['row'] for b in rows], list(range(12, 12+count)))
            self.assertEqual(sum(sum(v is not None for v in b['raw'].values()) for b in rows), values_count)
            for key, part in (('nonempty','notes'), ('struck','runs'), ('auxiliary','supplements')):
                self.assertEqual(sum(len(b.get(part, {})) for b in rows), spec['counts'][key])
            self.assertEqual(sum(len(b['links']) for b in rows) + sum(k.startswith(p+'!') for k in held),
                             sum(spec['counts']['links']) + spec['counts']['inline'])
            self.assertIn('X600', rows[-1]['raw']['model'])
            self.assertFalse(any(b['links'].get('product_page') for b in rows
                                 if b['row'] in ([20,58,60,145] if p == 'raphael' else [94])))

    def test_identity(self):
        rows = copy.deepcopy(source['rows'])
        before = [b.pop('id') for b in rows]
        rules = copy.deepcopy(review['profiles'])
        assign(rows[::-1], copy.deepcopy(ids), rules)
        self.assertEqual(before, [b['id'] for b in rows])
        self.assertEqual(len(set(before)), 339)
        with self.assertRaises(ValueError):
            assign(rows+[rows[0]], copy.deepcopy(ids), rules)
        self.assertNotEqual(identity(rows[149]), identity(rows[244]))
        rows[0]['raw']['model'] = '  ＭＳＩ　Ｍｅｇ  X870E Godlike '
        self.assertEqual(identity(rows[0]), identity(source['rows'][0]))
        rows[0]['raw']['model'] = '新名称'
        with self.assertRaises(ValueError):
            assign(rows, copy.deepcopy(ids), rules)
        rules['raphael']['identity']['12'] = rows[149]['id']
        with self.assertRaises(ValueError):
            assign(rows, copy.deepcopy(ids), rules)
        rules['raphael']['identity']['12'] = before[0]
        assign(rows, copy.deepcopy(ids), rules)
        self.assertEqual(before[0], rows[0]['id'])
        with self.assertRaises(ValueError):
            assign(rows[1:], copy.deepcopy(ids), rules)
        rules['raphael']['retired'] = [before[0]]
        registry = copy.deepcopy(ids)
        assign(rows[1:], registry, rules)
        self.assertFalse(registry['items'][0]['active'])
        rules['raphael']['retired'] = []
        with self.assertRaises(ValueError):
            assign(source['rows'], copy.deepcopy(registry), rules)
        rules['raphael']['identity']['12'] = 'new'
        assign(rows, registry, rules)
        self.assertEqual(rows[0]['id'], 'am5-000340')

    def test_purpose_and_url_hygiene(self):
        hosts = base['hosts']
        safe = 'https://www.bilibili.com/video/BV12345/'
        self.assertEqual(approved_url(safe+'?spm_id_from=test', 'review_1', hosts), safe)
        for link in ('http://www.msi.cn/', 'https://name@www.msi.cn/', 'https://www.msi.cn.evil.invalid/',
                     'https://www.msi.cn:8443/', 'https://www.msi.cn/%0a', 'javascript:alert(0)', safe):
            with self.assertRaises(ValueError):
                approved_url(link, 'product_page', hosts)
        self.assertTrue(approved_url('https://download.maxsun.com.cn:8443/manual', 'manual_en', hosts))
