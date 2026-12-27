"""Run from catalog. The original registries are frozen; added/identities continues each sequence."""

import argparse, json, re, shutil, hashlib
from pathlib import Path
from gap_format import format_values, check_core
from gap_polish import polish
from asus_notes import load_notes, apply_notes

parser = argparse.ArgumentParser()
parser.add_argument("root", type=Path)
parser.add_argument("--lines", default="bcad")
parser.add_argument("--check", action="store_true")
parser.add_argument("--media", action="store_true")
args = parser.parse_args()
brands = dict(
    asus="ASUS",
    msi="MSI",
    gigabyte="Gigabyte",
    asrock="ASRock",
    asrockrack="ASRock Rack",
    nzxt="NZXT",
    ecs="ECS",
)
limits = {"a": "gigabyte onda jingyue galaxy soyo".split(), "d": ["asus", "msi"]}
fields = "chipset cpu form memory dimm m2 sata x16 wifi usb_a usb_c lan".split()


def save(path, obj):
    content = json.dumps(obj, ensure_ascii=False, indent=2) + "\n"
    if args.check:
        assert path.read_text() == content, path
    else:
        path.write_text(content)


def clean(text, field=None):
    if not isinstance(text, str) or text.startswith(("https:", "http:")):
        return text
    text = re.sub(r"\^\{[®™]\}|[®™]", "", text)
    text = re.sub(r"\^\{【\d+†(\d+)】\}", r"（注\1）", text)
    text = re.sub(r"M\.2_(\d)", r"M2_\1", text, flags=re.I)
    text = re.sub(r"\bChipset\b", "芯片组", text, flags=re.I)
    if field == "board_size":
        return text.strip()
    return re.sub(r"(\d)[ \t]*×[ \t]*", r"\1x ", text).strip()


def rows(path):
    return map(json.loads, path.read_text().splitlines())


def profiles(s, cpu):
    if s != "am5":
        return [""]
    return [
        name
        for name, keys in [
            ("raphael", ["R7000", "R9000"]),
            ("phoenix1", ["R8000G1"]),
            ("phoenix2", ["R8000G2"]),
        ]
        if any((cpu or {}).get(k) in ("yes", "partial") for k in keys)
    ]


reviewed_notes = load_notes()
for slug in ("lga1700", "am5", "lga1851"):
    src = args.root / slug
    folder = Path("platforms") / slug
    out = folder / "added"
    out.mkdir(exist_ok=True)
    original = json.loads((folder / "identities.json").read_text())
    start = original["next"] if slug != "lga1851" else max(original.values()) + 1
    registry = out / "identities.json"
    ids = json.loads(registry.read_text()) if registry.exists() else {}
    assert sorted(ids.values()) == list(range(start, start + len(ids)))
    inventory = {
        r["key"]: r for r in rows(src / "inventory.jsonl") if r["decision"] == "include"
    }
    files = {"lga1700": args.lines, "am5": "ab", "lga1851": [""]}[slug]
    records = {}
    excluded = {}
    vendors = {}
    for line in files:
        base = src / "collect" / line
        citations = {
            i.get("eid", i.get("sid")): i["url"] for i in rows(base / "evidence.jsonl")
        }
        for r in rows(base / "records.jsonl"):
            key = r["key"]
            if key not in inventory:
                continue
            item = inventory[key]
            brand = item["brand"]
            if slug == "lga1700" and line in limits and brand not in limits[line]:
                continue
            assert key not in records, key
            core = r["core"]
            assert set(core) == set(fields)
            missing = [f for f in fields if core[f] is None]
            if len(missing) >= 3:
                excluded[key] = missing
                continue
            model = item["model"].strip()
            rev = item["revision"].strip()
            if rev and not model.lower().endswith(rev.lower()):
                model += " (Rev. " + rev + ")"
            values = {k: clean(v, k) for k, v in r["values"].items()}
            moved = {}
            for port in ("hdmi", "displayport", "vga"):
                if "（可选）" in str(values.get(port, "")) and not re.search(
                    "选配|可选", r["notes"].get(port, "")
                ):
                    moved[port] = "该接口为选配。"
            if core["wifi"] == "none" and "wifi" not in values:
                values["wifi"] = "NONE"
            values = format_values(values, moved)
            values.update(brand=brands.get(brand, brand.capitalize()), model=model)
            values["notes"] = {k: clean(v) for k, v in r["notes"].items()}

            # Resolve only the official citation referenced by this record.
            if not any(k.startswith(("manual", "product_page")) for k in values):
                values["sources"] = [citations[r["identity"]["eid"]]]
            views = profiles(slug, core["cpu"])
            assert views
            row = dict(core=core, ids={})
            view_notes = {views[0]: moved}
            for view in views:
                name = view + ":" + key
                row["ids"][view] = ids.setdefault(name, start + len(ids))
                if view.startswith("phoenix"):
                    view_notes[view] = {
                        k: v
                        for k, v in moved.items()
                        if k
                        not in (
                            "pcie_layout",
                            "pcie_x16_bandwidth",
                            "m2_layout",
                            "memory_frequency",
                        )
                    }
                    row[view] = format_values(
                        {k: clean(v) for k, v in r[view].items()}, view_notes[view]
                    )
            row["displayNotes"] = view_notes
            polish(row, values)
            if (slug, key) in reviewed_notes:
                apply_notes(reviewed_notes.pop((slug, key)), row, values, citations[r["identity"]["eid"]])
            check_core(slug, core, values)
            if slug == "lga1851":
                group = vendors.setdefault(brand, [])
                row["vendorIndex"] = len(group)
                group.append(values)
            else:
                row["values"] = values
            records[key] = row
    if slug != "lga1700" or set(files) == set("abcd"):
        assert inventory.keys() == records.keys() | excluded.keys(), (
            "清单中还有未处理的型号"
        )
    for brand, group in vendors.items():
        save(out / (brand + ".json"), group)
    save(registry, ids)
    save(out / "records.json", records)
    save(
        out / "excluded.json",
        dict(
            excluded,
            **{
                k: ["未采集"]
                for k in sorted(inventory.keys() - records.keys() - excluded.keys())
            },
        ),
    )
    print(slug, len(records), len(ids), excluded)
    if args.media:
        images = []
        for p in rows(Path(".work/gap/photos.jsonl")):
            if p.pop("slug") != slug:
                continue
            key = p.pop("key")
            if key not in records:
                continue
            p["target"] = key
            thumb = p["thumb"]
            file = Path(".work/gap/images") / thumb["file"]
            assert hashlib.sha256(file.read_bytes()).hexdigest() == thumb["sha256"]
            target = folder / "images" / file.name
            if args.check or target.exists():
                assert target.read_bytes() == file.read_bytes()
            else:
                shutil.copyfile(file, target)
            images.append(p)
        bindings = {(p["target"], p["role"]): p["original"] for p in images}
        expected = {
            (p["key"], p["role"]): p["sha256"]
            for f in src.glob("images/**/images.jsonl")
            for p in rows(f)
            if p["key"] in records
        }
        assert len(bindings) == len(images) and bindings == expected, "图片清单不同步"
        save(out / "media.json", images)

assert not reviewed_notes, reviewed_notes.keys()
