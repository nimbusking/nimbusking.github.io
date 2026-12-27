"""Localize vendor text and suppress only redundant slot descriptions."""
import json
import re
from pathlib import Path

ZH = json.loads(Path(__file__).with_name("gap_zh.json").read_text())
BAND = "pcie_x16_bandwidth"


def translate(text):
    if not isinstance(text, str):
        return text
    return "\n".join(ZH.get(line, line) for line in text.split("\n"))


def covered(note, layout):
    if not note.startswith("插槽规格：") or re.search("共享|拆分|处理器| 或 |/x", note):
        return False
    # Match distinct slots in order. A physical x16 slot marked (x4)
    # supplies the same electrical bandwidth as x4 in the summary.
    slots = iter(layout.splitlines())
    for item in note.removeprefix("插槽规格：").split(" / "):
        count, spec = re.fullmatch(r"(?:(\d+)x )?(.+)", item).groups()
        for _ in range(int(count or 1)):
            for slot in slots:
                electrical = re.sub(r" x16（(x\d+)）$", r" \1", slot)
                if any(s == spec or s.endswith(" " + spec) for s in (slot, electrical)):
                    break
            else:
                return False
    return True


def polish(row, values):
    def localize(mapping):
        for field, value in mapping.items():
            if field not in ("brand", "model"):
                mapping[field] = translate(value)

    localize(values)
    localize(values["notes"])
    for view, notes in row["displayNotes"].items():
        localize(notes)
        profile = row.get(view, {})
        localize(profile)
        layout = (profile if view.startswith("phoenix") else values).get("pcie_layout", "")
        if covered(notes.get(BAND, ""), layout):
            del notes[BAND]
