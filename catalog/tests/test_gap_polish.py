import re
import unittest

from tools.gap_polish import ZH, covered, translate


class VendorPolish(unittest.TestCase):
    def test_same_view_slot_order_and_bandwidth(self):
        a = "PCIEX16 [CPU] PCIe 4.0 x8"
        b = "PCIEX8 停用"
        note = "插槽规格：" + a + " / " + b
        layout = a.replace("x8", "x16（x8）") + "\n" + b
        self.assertTrue(covered(note, layout))
        for wrong in ("", a, b + "\n" + a, layout.replace("CPU", "芯片组"),
                      layout.replace("4.0", "3.0"), layout.replace("x8", "x4"),
                      layout.replace("PCIEX8", "PCIEX4")):
            self.assertFalse(covered(note, wrong))
        self.assertFalse(covered("插槽规格：2x " + a, a))

    def test_keep_conditions(self):
        for condition in ("共享时 x8", "x16 或 x8", "x8/x8", "处理器限制", "拆分"):
            spec = "PCIe 5.0 x16（" + condition + "）"
            self.assertFalse(covered("插槽规格：" + spec, spec))

    def test_translation_numbers_and_unmapped_lines(self):
        for source, target in ZH.items():
            self.assertCountEqual(re.findall(r"\d+", source), re.findall(r"\d+", target))
            self.assertEqual(translate(source + "\nPCI_E1"), target + "\nPCI_E1")
