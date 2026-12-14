"""Offline OOXML extraction. Never writes the workbook or loads its media."""
import argparse
import hashlib
import json
import posixpath
import re
import unicodedata
from collections import Counter
from pathlib import Path
from urllib.parse import urlsplit
from xml.etree import ElementTree as ET
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
WORK = ROOT / ".work"
REL = "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}"


def require(valid, msg):
    if not valid:
        raise ValueError(msg)


def load(path):
    return json.loads(path.read_text("utf8"))


def save(path, obj):
    path.parent.mkdir(parents=True, exist_ok=True)
    temp = path.with_suffix(".tmp")
    temp.write_text(json.dumps(obj, ensure_ascii=False, separators=(",", ":")) + "\n", "utf8")
    temp.replace(path)


def digest(path):
    with path.open("rb") as f:
        return hashlib.file_digest(f, "sha256").hexdigest()


def identity(raw):
    return [" ".join(unicodedata.normalize("NFKC", raw[k]).casefold().split())
            for k in ("chipset", "form_factor", "brand", "model", "memory_type")]


def text(node):
    return "".join(t.text or "" for t in node.iter() if t.tag.endswith("}t"))


def relations(z, owner):
    directory, name = posixpath.split(owner)
    path = posixpath.join(directory, "_rels", name + ".rels")
    return {r.get("Id"): r.get("Target") if r.get("TargetMode") == "External" else
            posixpath.normpath(posixpath.join(directory, r.get("Target"))).lstrip("/")
            for r in ET.fromstring(z.read(path))}


def inline(value):
    match = re.search(r"https?://", value, re.I)
    if not match:
        return value, None
    before, rest = value[:match.start()], value[match.start():]
    depth = 0
    for idx, ch in enumerate(rest):
        if ch.isspace() or (ch == ")" and depth == 0):
            break
        depth += (ch == "(") - (ch == ")")
    else:
        idx = len(rest)
    if before.endswith("(") and rest[idx:].startswith(")"):
        return before[:-1] + rest[idx+1:], rest[:idx]
    return before + rest[idx:], rest[:idx] if depth == 0 else ""


def allowed(url, hosts):
    try:
        parsed = urlsplit(url)
        return (parsed.scheme in ("http", "https") and parsed.hostname in hosts
                and not parsed.username and not parsed.password
                and (parsed.port is None or (parsed.hostname == "download.maxsun.com.cn" and parsed.port == 8443))
                and not re.search(r'[\s\\<>"\x00-\x1f]', url))
    except ValueError:
        return False


def values(sheet, strings):
    cells, hidden = {}, set()
    for row in sheet.findall("./{*}sheetData/{*}row"):
        if row.get("hidden") == "1":
            hidden.add(int(row.get("r")))
        for c in row.findall("{*}c"):
            ref, kind = c.get("r"), c.get("t", "n")
            require(c.find("{*}f") is None, f"公式需复核 {ref}")
            value = c.findtext("{*}v")
            if kind == "inlineStr":
                value = text(c)
            elif value is None:
                continue
            elif kind == "s":
                value = strings[int(value)]
            elif kind == "n":
                value = int(value) if value.isdigit() else float(value)
            cells[ref] = value
    return cells, hidden


def validate_layout(fields, base, cells):
    require(len(fields) == len({f["key"] for f in fields}) == 75, "列数或键重复")
    require(len({f["col"] for f in fields}) == 75, "重复列")
    for ref, value in base["anchors"].items():
        require(cells.get(ref) == value, f"表头或边界不匹配 {ref}，实际 {cells.get(ref)}")
    for i, f in enumerate(fields, 1):
        a, b = divmod(i - 1, 26)
        require(f["i"] == i and f["col"] == (chr(64+a) if a else "") + chr(65+b), f"列次序错误 {i}")


def extract(path, platform, folder):
    base, fields = load(folder/"baseline.json"), load(folder/"fields.json")
    sha = digest(path)
    with ZipFile(path) as z:
        book = ET.fromstring(z.read("xl/workbook.xml"))
        s = next(x for x in book.findall(".//{*}sheet") if x.get("name") == base["sheet"])
        name = relations(z, "xl/workbook.xml")[s.get(REL+"id")]
        sheet = ET.fromstring(z.read(name))
        refs = relations(z, name)
        strings = [text(n) for n in ET.fromstring(z.read("xl/sharedStrings.xml"))]
        cells, hidden = values(sheet, strings)
        present = {c.get("r") for c in sheet.findall(".//{*}sheetData/{*}row/{*}c")}
        comments = {c.get("ref"): text(c) for c in ET.fromstring(z.read("xl/comments1.xml")).findall(".//{*}comment")}
        urls = {h.get("ref"): refs.get(h.get(REL+"id")) for h in sheet.findall(".//{*}hyperlink")}
    validate_layout(fields, base, cells)
    first, last = map(int, re.findall(r"\d+", base["range"]))
    require(sheet.find("{*}dimension").get("ref") == f"A1:BW{last}", "工作表范围有变化")
    rows, alerts, blanks, links, embedded = [], {}, {}, Counter(), Counter()
    for r in range(first, last+1):
        raw, notes, targets = {}, {}, {}
        for f in fields:
            col, key = f["col"], f["key"]
            addr = col + str(r)
            if addr in comments:
                notes[key] = [{"cell": addr, "text": comments[addr]}]
            val = cells.get(addr)
            if f["role"] == "separator":
                require(val == "+", addr)
                continue
            if f["role"] in ("image", "spacer"):
                require(not str(val or "").strip(), addr)
                continue
            if val is None or not str(val).strip():
                blanks[addr] = "空白单元格" if addr in present else "不存在"
            if f["role"] == "reference":
                val, body = inline(val or "")
                rel = urls.get(addr)
                links[col] += int(rel is not None)
                embedded[col] += int(body is not None)
                link = rel or body
                if body is not None and (not link or (rel and rel != body)):
                    alerts[addr] = "正文链接有歧义"
                if link and not allowed(link, base["hosts"]):
                    alerts[addr] = "地址格式或主机需核实"
                if link:
                    targets[key] = {"url": link, "source": "relation" if rel else "inline"}
                elif val.strip() not in ("", "-"):
                    alerts[addr] = "仅有版本信息"
            elif val is None or not str(val).strip():
                alerts[addr] = "未提供"
            raw[key] = val if val is not None and str(val).strip() else None
        require(len(raw) == 64 and all(identity(raw)), f"关键列缺失 {r}")
        for col, key in [("D", "model"), ("BU", "product_page")]:
            v = raw[key] if col == "D" else targets.get(key, {}).get("url", "")
            chip = re.search("[BHZX][67][0-9]0", v.upper())
            if chip and chip[0] != raw["chipset"]:
                alerts[col+str(r)] = "与芯片组列不一致"
        if not re.fullmatch(r"\[[0-9+x]+\]", raw["vcore_phases"].strip()):
            alerts[f"O{r}"] = "相数格式异常"
        if not re.fullmatch(r"\d+A(\d+C)?", re.sub(r"\s", "", raw["rear_usb_total"])):
            alerts[f"BE{r}"] = "USB 总数格式异常"
        rows.append(dict(row=r, raw=raw, notes=notes, links=targets))
    counts = dict(rows=len(rows), hidden=len(hidden & set(range(first,last+1))),
                  headers=sum(int(re.search(r"\d+", k)[0]) < first for k in comments),
                  comments=sum(len(b["notes"]) for b in rows), commentRows=sum(bool(b["notes"]) for b in rows),
                  chipsets=len({b["raw"]["chipset"] for b in rows}), brands=len({b["raw"]["brand"] for b in rows}),
                  links=[links[k] for k in ("BU","BV","BW")], inline=[embedded[k] for k in ("BU","BV","BW")])
    out = WORK / platform
    save(out/"audit.json", dict(sha256=sha, counts=counts, alerts=alerts, headers={k:v for k,v in comments.items() if int(re.search(r"\d+",k)[0]) < first}))
    require(sha == base["sha256"] and counts == base["counts"], "来源版本或基准变化，见 audit.json")
    require(sha == digest(path), "源文件已变化")
    save(out/"candidate.json", dict(sha256=sha, rows=rows, blanks=blanks))
    print("抽取完成", counts, "候选摘要", digest(out/"candidate.json"))


def assign(rows, registry, decisions, platform):
    lookup = {tuple(k): d["id"] for d in registry["items"] for k in d["keys"]}
    records = {d["id"]: d for d in registry["items"]}
    require(len(records) == len(registry["items"]) and len(lookup) == sum(len(d["keys"]) for d in records.values()), "重复身份")
    used = set()
    for row in rows:
        key = identity(row["raw"])
        bid = lookup.get(tuple(key))
        if bid is None:
            action = decisions.get(str(row["row"]))
            if action == "new" or (not registry["items"] and decisions.get("initial")):
                bid = f'{platform}-{registry["next"]:06d}'
                registry["next"] += 1
                require(bid not in records, "ID 不可复用")
                records[bid] = {"id":bid, "keys":[], "active":True}
            else:
                require(action in records and records[action]["active"], f"未指定新身份或更名映射 {row['row']}")
                bid = action
            records[bid]["keys"].append(key)
            lookup[tuple(key)] = bid
        require(bid not in used and records[bid]["active"], f"身份冲突 {bid}")
        used.add(bid)
        row["id"] = bid
    for bid, record in records.items():
        if record["active"] and bid not in used:
            require(bid in decisions.get("retired", []), f"未确认删除 {bid}")
            record["active"] = False
    registry["items"] = list(records.values())


def approve(folder, platform):
    out = WORK / platform
    review = load(folder/"review.json")
    base = load(folder/"baseline.json")
    candidate, audit = load(out/"candidate.json"), load(out/"audit.json")
    require(review["candidate"] == digest(out/"candidate.json") and
            base["sha256"] == candidate["sha256"] == audit["sha256"] and
            audit["counts"] == base["counts"], "待审输入已变化")
    ids = folder/"identities.json"
    registry = load(ids) if ids.exists() else {"next":1, "items":[]}
    assign(candidate["rows"], registry, review["identity"], platform)
    columns = {f["col"]:f["key"] for f in load(folder/"fields.json")}
    issues = review["decisions"]
    require(set(audit["alerts"]) <= issues.keys(), "存在未处理告警")
    require(all(re.fullmatch(r"([A-Z]+)(\d+)", a) and re.match("[A-Z]+", a)[0] in columns and
                int(re.search(r"\d+",a)[0]) in {b["row"] for b in candidate["rows"]} for a in issues),
            "审核决定引用了无效单元格")
    held = {}
    for b in candidate["rows"]:
        b["issues"] = {}
        for addr, reason in issues.items():
            col, num = re.fullmatch(r"([A-Z]+)(\d+)", addr).groups()
            if int(num) != b["row"]:
                continue
            require(reason, addr)
            k = columns[col]
            b["issues"][k] = reason
            old = b["links"].pop(k, None)
            if old and allowed(old["url"], base["hosts"]):
                held[addr] = old["url"]
        require(all(allowed(t["url"], base["hosts"]) for t in b["links"].values()), "链接未通过")
        require(not re.search(r"[\w.+-]+@[\w.-]+\.\w+|file://|https?://", json.dumps([b["raw"],b["notes"]], ensure_ascii=False)), "原文需脱敏")
    candidate["metadata"] = {"platform": platform, **{k:base[k] for k in ("sheet","range","attribution","asOf")}}
    save(folder/"held-links.json", held)
    save(ids, registry)
    save(folder/"source.json", candidate)
    print("已审核", len(candidate["rows"]), "条")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--platform", required=True)
    parser.add_argument("--xlsx", type=Path)
    parser.add_argument("--approve", action="store_true")
    args = parser.parse_args()
    require(re.fullmatch("[a-z0-9-]+", args.platform), "平台名不合法")
    folder = ROOT / "platforms" / args.platform
    adapter = load(ROOT/"platforms/index.json").get(args.platform, {}).get("adapter")
    require(adapter in ("am5", "lga1700") and adapter == args.platform, "未注册平台")
    require(args.approve or args.xlsx, "缺少 --xlsx")
    if adapter == "am5":
        import am5_import
        if args.approve:
            am5_import.approve(folder)
        else:
            am5_import.extract(args.xlsx, folder)
    elif args.approve:
        approve(folder, args.platform)
    else:
        extract(args.xlsx, args.platform, folder)
