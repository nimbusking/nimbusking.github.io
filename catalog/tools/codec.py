"""Use the original image, never a thumbnail, to encode and verify a reference image."""
import hashlib
import os
import subprocess
import tempfile
from pathlib import Path


def magick(raw, *args):
    return subprocess.check_output(["magick", "-limit", "thread", "1", "-", *args], input=raw)


def sha(raw):
    return hashlib.sha256(raw).hexdigest()


def dimensions(raw):
    return tuple(map(int, magick(raw, "-format", "%w %h", "info:").split()))


def pixels(raw):
    return sha(magick(raw, "-depth", "8", "rgba:-"))


def variant(images, raw):
    checksum = sha(raw)
    name = checksum[:24] + ".webp"
    target = images / name
    w, h = dimensions(raw)
    with tempfile.NamedTemporaryFile(dir=images) as tmp:
        tmp.write(raw)
        tmp.flush()
        try:
            os.link(tmp.name, target)
        except FileExistsError:
            if target.is_symlink() or not target.is_file() or sha(target.read_bytes()) != checksum:
                raise ValueError("图片短名冲突 " + name)
    return {"file": name, "w": w, "h": h, "sha256": checksum}


def encode(images: Path, raw: bytes, lossy=False):
    """lossy 时大图用质量 95 的有损 WebP，rgba 记成品解码后的像素。转完反而更大的保留无损。"""
    original = sha(raw)
    # Preserve even RGB under fully transparent pixels. Strip container metadata.
    full = magick(raw, "-strip", "-define", "webp:lossless=true",
                  "-define", "webp:exact=true", "-define", "webp:method=6",
                  "-quality", "100", "webp:-")
    pixel_hash = pixels(raw)
    if dimensions(raw) != dimensions(full) or pixels(full) != pixel_hash:
        raise ValueError("原始尺寸或 RGBA 像素发生改变 " + original)
    small = magick(raw, "-resize", "360x320>", "-strip", "-define", "webp:method=5",
                   "-quality", "78", "webp:-")
    result = {"original": original, "rgba": pixel_hash, "thumb": variant(images, small)}
    if lossy:
        packed = magick(raw, "-strip", "-define", "webp:method=6", "-define", "webp:use-sharp-yuv=1",
                        "-quality", "95", "webp:-")
        if dimensions(packed) != dimensions(raw):
            raise ValueError("有损图尺寸改变 " + original)
        if len(packed) < len(full):
            return {**result, "rgba": pixels(packed), "lossy": True, "large": variant(images, packed)}
    return {**result, "large": variant(images, full)}
