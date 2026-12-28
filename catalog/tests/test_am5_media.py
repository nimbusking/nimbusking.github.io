import io
import sys
import tempfile
import unittest
from collections import Counter
from pathlib import Path
from zipfile import ZipFile

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'tools'))
from am5_media import layer, verify_review
from codec import sha
from import_xlsx import ROOT, digest, load


class DrawingLayer(unittest.TestCase):
    """A small in-memory sheet with a nonstandard part name and two images at E59."""

    def sample(self, shape='<sp/>', relation='Target="../media/image13.png"'):
        def image(r, rid, y):
            def point(col, row, offset):
                return f'<col>{col}</col><colOff>42</colOff><row>{row}</row><rowOff>{offset}</rowOff>'
            return (f'<twoCellAnchor><from>{point(4, r, y)}</from><to>{point(4, 79, 204)}</to>'
                    f'<pic><blip r:embed="{rid}"/></pic></twoCellAnchor>')

        rel = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'
        stream = io.BytesIO()
        with ZipFile(stream, 'w') as z:
            z.writestr('xl/worksheets/b.xml', f'<sheet xmlns:r="{rel}"><drawing r:id="r4"/></sheet>')
            z.writestr('xl/worksheets/_rels/b.xml.rels',
                       '<rels><rel Id="r4" Type="drawing" Target="../drawings/c.xml"/></rels>')
            z.writestr('xl/drawings/_rels/c.xml.rels',
                       f'<rels><rel Id="edge" Type="image" {relation}/>'
                       '<rel Id="carbon" Type="image" Target="../media/image95.png"/></rels>')
            z.writestr('xl/drawings/c.xml', f'<drawing xmlns:r="{rel}">' +
                       image(3, 'carbon', 42) * 32 + f'<twoCellAnchor>{shape}</twoCellAnchor>' +
                       image(58, 'edge', 1282797) + image(58, 'carbon', 17104) + '</drawing>')
            for i in (13, 95):
                z.writestr(f'xl/media/image{i}.png', b'')
        with ZipFile(stream) as z:
            return layer(z, 'xl/worksheets/b.xml', 'phoenix2', [{'col': col} for col in 'ABCDE'],
                         {59: 'am5-000292'}, {'roles': {'E': 'board'}, 'positions': {'E': 2},
                                              'count': 34, 'files': 2})

    def test_anchors_are_candidates_not_targets(self):
        items = self.sample()
        self.assertEqual(len(items), 34)
        self.assertTrue(all(x['role'] is None for x in items[:32]))
        edge, carbon = items[-2:]
        self.assertEqual((edge['ordinal'], carbon['ordinal']), (33, 34))
        self.assertEqual(edge['ref'], carbon['ref'])
        self.assertEqual(edge['start'], [4, 42, 58, 1282797])
        self.assertEqual(edge['end'][2], 79)
        self.assertTrue(all('target' not in x for x in items))

    def test_refuse_unresolved_picture_and_foreign_relationships(self):
        with self.assertRaisesRegex(ValueError, '未识别'):
            self.sample(shape='<pic/>')
        for relation in ('Target="../media/missing.png"', 'Target="../../../other.png"',
                         'TargetMode="External" Target="https://example.org/a.png"'):
            with self.subTest(relation=relation), self.assertRaises(ValueError):
                self.sample(relation=relation)

    def test_review_requires_full_position_and_same_profile(self):
        headers, *rest = self.sample()
        edge, carbon = rest[-2:]
        rows = [{'profile': 'phoenix2', 'id': 'edge'}, {'profile': 'phoenix2', 'id': 'carbon'},
                {'profile': 'phoenix1', 'id': 'other'}]
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp).resolve()
            for record in (edge, carbon):
                for variant in ('thumb', 'large'):
                    raw = (record['file'] + variant).encode()
                    name = sha(raw)[:24] + '.webp'
                    (root / name).write_bytes(raw)
                    record[variant] = dict(file=name, sha256=sha(raw), w=1, h=1)
            omitted = [{**headers, 'reason': '表头'}]
            choices = [{**edge, 'target': 'edge', 'reason': '白色'}, {**carbon, 'target': 'carbon', 'reason': '黑色'}]

            def check(items, excluded=omitted):
                verify_review([headers, edge, carbon], dict(items=items, omitted=excluded), rows, root, root)

            check(choices)
            for change in (dict(target='other'), dict(target='carbon'), dict(ordinal=34), dict(reason=''),
                           dict(start=[4, 42, 58, 0]), dict(end=[4, 42, 60, 204])):
                with self.subTest(change=change), self.assertRaises(ValueError):
                    check([{**choices[0], **change}, choices[1]])
            with self.assertRaisesRegex(ValueError, '遗漏'):
                check(choices, [])
            (root / edge['large']['file']).write_bytes(b'bad')
            with self.assertRaisesRegex(ValueError, '变体'):
                check(choices)


class ReviewedManifest(unittest.TestCase):
    def test_pinned_workbook_without_local_originals(self):
        folder = ROOT / 'platforms' / 'am5'
        media, source = load(folder / 'media.json'), load(folder / 'source.json')
        self.assertEqual(media['sha256'], source['sha256'])
        rows = {r['id']: r for r in source['rows']}
        items, omitted = media['items'], media['omitted']
        self.assertEqual(len(items), 676)
        self.assertEqual(len(omitted), 98)
        self.assertEqual(len({(p['profile'], p['ordinal']) for p in items + omitted}), 774)
        self.assertEqual(len({p['file'] for p in items + omitted}), 319)
        self.assertEqual(len({p['original'] for p in items + omitted if p['role']}), 288)
        self.assertEqual({(p['profile'], p['ref']) for p in omitted if p['role']},
                         {('raphael', 'E141'), ('raphael', 'BE141')})
        self.assertEqual(Counter(p['profile'] for p in omitted if not p['role']),
                         {'raphael': 32, 'phoenix1': 32, 'phoenix2': 32})
        self.assertEqual(len({(p['target'], p['role']) for p in items}), 676)
        self.assertEqual(sum(p['target'] != p['id'] for p in items), 2)
        for profile in ('phoenix1', 'phoenix2'):
            conflict = [p for p in items if p['profile'] == profile and p['ref'] == 'E59']
            self.assertEqual({Path(p['file']).name: rows[p['target']]['row'] for p in conflict},
                             {'image13.png': 60, 'image95.png': 59})
        self.assertEqual(len({p['large']['sha256'] for p in items}), 286)
        thumbs = {p['thumb']['file']: p['thumb']['sha256'] for p in items}
        self.assertEqual(len(thumbs), 286)
        added = load(folder / 'added/media.json')
        extra = {p['thumb']['file']: p['thumb']['sha256'] for p in added}
        self.assertEqual(len(extra), 1148)
        self.assertEqual({p.name: digest(p) for p in (folder / 'images').iterdir()}, extra | thumbs)
        self.assertFalse({p['large']['file'] for p in added} & set(extra | thumbs))
        self.assertFalse({p['large']['file'] for p in items} & set(thumbs))
