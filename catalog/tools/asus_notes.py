"""Reviewed exceptions to vendor note extraction. Keep quantity status unchanged."""
import json
from pathlib import Path

DATA = Path(__file__).with_suffix(".json")


def load_notes():
    result = {}
    for edit in json.loads(DATA.read_text()):
        key = edit["platform"], edit["key"]
        fields = result.setdefault(key, {})
        assert edit["field"] not in fields
        assert edit["quotes"] and all(edit["quotes"])
        assert edit["after"] and "原文条件不完整" not in edit["after"]
        fields[edit["field"]] = edit
    return result


def apply_notes(fields, row, values, source):
    for field, edit in fields.items():
        assert edit["model"] == values["model"] and source == edit["url"]
        assert values["notes"].get(field, "") == edit["before"]
        if field == "sata_count":
            # This is a port sharing rule, not a change to the physical count.
            for notes in row["displayNotes"].values():
                assert field not in notes
                notes[field] = edit["after"]
        else:
            assert field in ("m2_layout", "pcie_layout", "rear_usb_c")
            values["notes"][field] = edit["after"]
