"""Map drawing anchors to IDs and encode local WebP candidates. No changes to source/."""
import argparse
from pathlib import Path
from codec import encode, pixels, dimensions, sha
import subprocess
from concurrent.futures import ThreadPoolExecutor
from import_xlsx import ROOT, WORK, REL, ZipFile, ET, load, save, require, digest, relations, Counter, re


def anchors(z, folder, policy):
    data = load(folder/"source.json")
    ids = {r["row"]:r["id"] for r in data["rows"]}
    cols = [f["col"] for f in load(folder/"fields.json")]
    name = "xl/drawings/drawing1.xml"
    refs = relations(z, name)
    sheet = ET.fromstring(z.read("xl/worksheets/sheet1.xml"))
    heights = {int(e.get("r")): float(e.get("ht","15.5"))*12700 for e in sheet.findall(".//{*}row")}
    def point(e):
        return [int(e.findtext("{*}"+k)) for k in ("col","colOff","row","rowOff")]
    for item in ET.fromstring(z.read(name)):
        pic = item.find(".//{*}blip")
        if pic is None:
            continue
        start, end = point(item.find("{*}from")), point(item.find("{*}to"))
        c, _, r, y = start
        col, row = cols[c], r + 1
        role = policy["roles"].get(col)
        filename = refs[pic.get(REL+"embed")]
        require(filename.startswith("xl/media/"), filename)
        reason = ""
        if row not in ids or not role:
            reason = "非标准位置"
        elif end[0] > c+2 or end[0] < c or end[2] not in (r,r+1):
            reason = "范围偏移"
        elif end[2] != r and heights[row]-y < 4*end[3]:
            reason = "跨行过多"
        yield {"file":filename, "start":start, "end":end, "ref":f"{col}{row}",
               "id":ids.get(row), "role":role, "reason":reason}


def main(platform, path, fresh=False):
    require(re.fullmatch("[a-z0-9-]+", platform), "平台名不合法")
    folder = ROOT/"platforms"/platform
    out = WORK/platform
    images = out/"images"
    images.mkdir(exist_ok=True, parents=True)
    policy = load(folder/"media-policy.json")
    require(policy["sha256"] == digest(path) == load(folder/"source.json")["sha256"], "图集与输入不匹配")
    version = subprocess.check_output(["magick","-version"], text=True).splitlines()[0]
    require(policy["encoder"] in version, version)

    def convert(source):
        raw = z.read(source)
        cache = out/"encoded"/(Path(source).name+".json")
        if not fresh and cache.exists():
            v = load(cache)
            if (v["original"] == sha(raw) and
                    all(re.fullmatch("[a-f0-9]{24}[.]webp", v[k]["file"]) and
                        (images/v[k]["file"]).is_file() and digest(images/v[k]["file"]) == v[k]["sha256"]
                        for k in ("thumb", "large"))):
                large = v["large"]
                full = (images/large["file"]).read_bytes()
                require(dimensions(raw) == dimensions(full) == (large["w"], large["h"]) and
                        pixels(raw) == v["rgba"] == pixels(full), "大图不一致 "+source)
                return source, v
        result = encode(images, raw)
        save(cache, result)
        return source, result

    with ZipFile(path) as z:
        if platform == 'am5':
            from am5_media import inspect_drawings, verify_review
            items, names = inspect_drawings(z, folder, policy)
        else:
            items = list(anchors(z, folder, policy))
            names = {p["file"] for p in items}
            non_pictures = sum(pic.find(".//{*}blip") is None for pic in ET.fromstring(z.read("xl/drawings/drawing1.xml")))
            require(names == {f for f in z.namelist() if f.startswith("xl/media/") and not f.endswith("/")}, "媒体引用变化")
            require((len(items),len(names),non_pictures) == (991,890,1), "绘图层变化")
            totals = Counter(p["ref"] for p in items)
            for p in items:
                if totals[p["ref"]] > 1:
                    p["reason"] = "多图重叠"
        save(out/"media-audit.json",items)
        with ThreadPoolExecutor(6) as pool:
            results = dict(pool.map(convert, sorted(names, key=lambda n:-z.getinfo(n).file_size)))
    # Only AM5 header decorations bypass the encoder. They still need an omission record.
    candidates = [{**p, **results.get(p["file"], {})} for p in items]
    save(out/"media-candidate.json", {"sha256":policy["sha256"], "items":candidates})
    print(len(results), "份媒体已核对尺寸及像素。候选仅供复核，禁止按行自动发布。")
    current = folder/"media.json"
    if current.exists():
        manifest = load(current)
        remote = load(ROOT/"release.json").get("delivery", {}).get(platform) == "remote"
        require(manifest["sha256"] == policy["sha256"], "复核表已过期")
        if platform == 'am5':
            verify_review(candidates, manifest, load(folder/'source.json')['rows'], folder/'images', images)
            print("逐项核对通过",len(manifest["items"]),"次采用，",len(manifest["omitted"]),"次排除")
            return
        by_key = {(a["ref"],a["file"]):a for a in candidates}
        require(len(by_key) == len(items), "锚点和文件不能唯一定位")
        for p in manifest["items"]:
            original = by_key.pop((p["ref"],p["file"]))
            require(all(original[k] == p[k] for k in original if k!="reason"), p["ref"])
            for k in ("thumb","large"):
                local = folder/"images"/p[k]["file"]
                if remote and k == "large" and not local.is_symlink() and not local.exists():
                    local = images/p[k]["file"]  # Regenerated from the pinned workbook above.
                require(not local.is_symlink() and digest(local) == p[k]["sha256"], p[k]["file"])
        for p in manifest["omitted"]:
            require(p["reason"] and by_key.pop((p["ref"],p["file"]))["original"] == p["original"],p["ref"])
        require(not by_key,"复核遗漏")
        print("逐项核对通过",len(manifest["items"]),"次采用，",len(manifest["omitted"]),"次排除")


if __name__=="__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--platform", required=True)
    parser.add_argument("--xlsx", required=True)
    parser.add_argument("--fresh", action="store_true", help="不使用本地编码缓存")
    args = parser.parse_args()
    main(args.platform, Path(args.xlsx), args.fresh)
