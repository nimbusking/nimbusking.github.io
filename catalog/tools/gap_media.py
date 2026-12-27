"""Encode the read-only gap manifests using the catalog's vendor-photo codec."""

import argparse
import concurrent.futures
import json
from pathlib import Path
import lga1851_media as media


def convert(entry):
    slug = entry["slug"]
    original = Path(entry["file"]).resolve()
    if (
        original.parent != Path("/mnt/soft/doc/gap-media-" + slug + "/originals")
        or media.sha(original.read_bytes()) != entry["sha256"]
    ):
        raise ValueError("原图路径或摘要不符 " + entry["key"])
    photo = media.prepare(dict(entry, id=entry["key"]), panel_only=True)
    return dict(photo, key=entry["key"], slug=slug)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("root", type=Path)
    parser.add_argument("--workers", type=int, default=8)
    args = parser.parse_args()
    work = Path(".work/gap")
    media.WORK = work / "encoded"
    media.IMAGES = work / "images"
    media.IMAGES.mkdir(parents=True, exist_ok=True)
    entries = [
        dict(e, slug=slug)
        for slug in ("lga1700", "am5", "lga1851")
        for f in sorted((args.root / slug).glob("images/**/images.jsonl"))
        for e in map(json.loads, f.read_text().splitlines())
    ]
    expected = set((args.root / "am5/rotate-b.txt").read_text().splitlines())
    tmp = work / "photos.tmp"
    with (
        concurrent.futures.ThreadPoolExecutor(args.workers) as pool,
        tmp.open("w") as out,
    ):
        for row in pool.map(convert, entries):
            if row["slug"] == "am5" and row["role"] == "rear_io" and row["rotate"]:
                expected.discard(row["key"])
            print(json.dumps(row, ensure_ascii=False), file=out, flush=True)
    if expected:
        raise ValueError("后置接口图待复核 " + str(expected))
    tmp.replace(work / "photos.jsonl")
    print(len(entries), "张厂商图片已核对")
