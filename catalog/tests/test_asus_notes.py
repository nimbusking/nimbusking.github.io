import json
import unittest
from pathlib import Path

from tools.asus_notes import load_notes


class AsusNotes(unittest.TestCase):
    def test_sources_and_display(self):
        records = {
            slug: json.loads(Path("platforms", slug, "added/records.json").read_text())
            for slug in ("am5", "lga1700")
        }
        for (slug, key), fields in load_notes().items():
            record = records[slug][key]
            for name, entry in fields.items():
                with self.subTest(key=key, field=name):
                    self.assertRegex(entry["url"], r"^https://[\w.]+\.asus\.com(?:\.cn)?/")
                    self.assertNotEqual(entry["before"], entry["after"])
                    for notes in record["displayNotes"].values():
                        self.assertEqual(
                            record["values"]["notes"].get(name, notes.get(name)),
                            entry["after"],
                        )

    def test_truncated_footnotes(self):
        fixed = 0
        for fields in load_notes().values():
            note = fields.get("m2_layout", {})
            if "原文条件不完整" not in note.get("before", ""):
                continue
            fixed += 1
            text = note["after"]
            self.assertIn("M2_2", text)
            self.assertIn("停用", text)
            if "USB4" in text:
                self.assertIn("任一", text)
                self.assertIn("BIOS", text)
                self.assertIn("SATA6G_4", fields["pcie_layout"]["after"])
            else:
                self.assertIn("8000", text)
                self.assertIn("SSD", text)
                self.assertIn("x8", fields["pcie_layout"]["after"])
        self.assertEqual(fixed, 5)
