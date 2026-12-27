import unittest
from tools.gap_format import check_core, format_values


class VendorDisplay(unittest.TestCase):
    def test_dimensions_and_conditions(self):
        notes = {}
        values = format_values(
            {
                "board_size": "12 inch x 9.6 inch (30.5 cm x 24.4 cm)",
                "cpu_power_connectors": "24Pin+8Pin",
                "hdmi": "1 x HDMI 2.1 TMDS/FRL 8G Compatible",
                "wifi": "Wi-Fi 6E · Intel AX211 · 蓝牙 5.2",
                "memory_frequency": "双条 7200，单条 8200(OC)",
                "m2_layout": "M2 [CPU] PCIe 4.0 x4 · 22110/2280",
            },
            notes,
        )
        self.assertEqual(
            values,
            {
                "board_size": "305 × 244 mm",
                "cpu_power_connectors": "1x 8-pin",
                "hdmi": "1x HDMI 2.1 TMDS/FRL 8G",
                "wifi": "Intel Wi-Fi 6E AX211",
                "memory_frequency": "8200",
                "m2_layout": "M.2 [CPU] PCIe 4.0 x4 · 2280/22110",
            },
        )
        self.assertIn("蓝牙 5.2", notes["wifi"])
        self.assertIn("双条 7200", notes["memory_frequency"])

    def test_zero_is_not_missing(self):
        core = dict(
            chipset="B760",
            form="ATX",
            memory="DDR5",
            dimm=2,
            cpu={"12": "yes"},
            m2=0,
            sata=0,
            x16=1,
            wifi="none",
            usb_a=4,
            usb_c=0,
            lan=[2.5],
        )
        raw = dict(
            chipset="B760",
            form_factor="ATX",
            memory_type="DDR5",
            dimm_slots=2,
            cpu_support="12 代",
            m2_count="0x",
            sata_count="0x",
            pcie_x16_count="1x",
            wifi="NONE",
            rear_usb_total="4A0C",
            ethernet="1x 2.5GbE",
        )
        check_core("lga1700", core, raw)
        for key in raw:
            with self.subTest(key=key), self.assertRaises((AssertionError, KeyError)):
                check_core("lga1700", core, {k: v for k, v in raw.items() if k != key})
