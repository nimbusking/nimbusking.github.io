import copy
import json
import sys
import unittest
from pathlib import Path
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT/"tools"))
from import_xlsx import values, inline, allowed, validate_layout, assign, load

platform = ROOT/"platforms/lga1700"
fields = load(platform/"fields.json")
base = load(platform/"baseline.json")


class Import(unittest.TestCase):
    def test_sparse(self):
        xml = """<worksheet xmlns="urn:x"><sheetData>
        <row r="12" hidden="1">
          <c r="A12" t="s"><v>0</v></c><c r="B12"/>
          <c r="D12" t="inlineStr"><is><r><t>板</t></r><r><t>卡</t></r></is></c>
          <c r="Z12"><v>4</v></c><c r="AU12" t="inlineStr"><is><t> </t></is></c>
        </row></sheetData><mergeCells><mergeCell ref="A9:A11"/></mergeCells></worksheet>"""
        cells, hidden = values(ET.fromstring(xml),["Z790"])
        self.assertEqual(hidden,{12})
        self.assertEqual(cells,{"A12":"Z790","D12":"板卡","Z12":4,"AU12":" "})
        with self.assertRaises(ValueError):
            values(ET.fromstring(xml.replace('<v>4','<f>1+3</f><v>4')),["Z790"])

    def test_fields(self):
        validate_layout(fields,base,base["anchors"])
        self.assertEqual(sum(f["role"] in ("value","reference") for f in fields),64)
        for bad in ([fields[1],fields[0],*fields[2:]], [fields[1],*fields[1:]]):
            with self.assertRaises(ValueError):
                validate_layout(bad,base,base["anchors"])
        with self.assertRaises(ValueError):
            validate_layout(fields,base,{**base["anchors"],"BU6":"偏移"})

    def test_urls(self):
        url="https://www.asus.com/test(v1).pdf"
        self.assertEqual(inline("版本("+url+")"),("版本",url))
        self.assertEqual(inline("版本"),("版本",None))
        self.assertTrue(allowed(url,base["hosts"]))
        for link in ["", "javascript:alert(1)", "https://www.asus.com.evil.invalid/",
                     "https://name@www.asus.com/", "file:///etc", "https://www.asus.com/a b"]:
            self.assertFalse(allowed(link,base["hosts"]))

    def test_identity(self):
        rows=load(platform/"source.json")["rows"]
        registry=load(platform/"identities.json")
        self.assertEqual(len(set(b["raw"]["model"] for b in rows)),475)
        expected=[b.pop("id") for b in rows]
        assign(rows[::-1],registry,{},"lga1700")
        self.assertEqual(expected,[b["id"] for b in rows])
        with self.assertRaises(ValueError):
            assign(rows+[rows[0]],copy.deepcopy(registry),{},"lga1700")
        rows[0]["raw"]["model"]="renamed"
        with self.assertRaises(ValueError):
            assign(rows,copy.deepcopy(registry),{},"lga1700")
        assign(rows,registry,{"12":expected[0]},"lga1700")
        with self.assertRaises(ValueError):
            assign(rows[1:],copy.deepcopy(registry),{},"lga1700")
        assign(rows[1:],registry,{"retired":[expected[0]]},"lga1700")
        with self.assertRaises(ValueError):
            assign(rows,registry,{"12":"new"},"lga1700")
        rows[0]["raw"]["model"]="new item"
        assign(rows,registry,{"12":"new"},"lga1700")
        self.assertNotIn(rows[0]["id"],expected)

    def test_audit(self):
        rows=load(platform/"source.json")["rows"]
        self.assertEqual(sum(len(r["notes"]) for r in rows),724)
        self.assertEqual(rows[65-12]["notes"]["board_image"][0]["cell"],"E65")
        self.assertEqual(len(load(platform/"source.json")["blanks"]),8)
        self.assertEqual(sum(len(r["links"]) for r in rows)+len(load(platform/"held-links.json")),1346)
        self.assertEqual(base["counts"]["hidden"],369)
        self.assertEqual(sum(base["counts"]["links"]),1322)
        self.assertEqual(sum(base["counts"]["inline"]),24)
