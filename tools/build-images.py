#!/usr/bin/env python3
"""Quét assets/images/<MÃ SẢN PHẨM>/ và tạo lại js/images.js.

Cách dùng: bỏ ảnh vào thư mục đúng mã sản phẩm (vd assets/images/SHF-001/1.jpg, 2.jpg ...)
rồi chạy:  python3 tools/build-images.py
Ảnh đầu tiên (theo tên, sắp xếp số tự nhiên) là ảnh đại diện.
"""
import json, pathlib, re

root = pathlib.Path(__file__).resolve().parent.parent
img_dir = root / "assets" / "images"
EXTS = {".jpg", ".jpeg", ".png", ".webp", ".avif"}
nat = lambda f: [int(t) if t.isdigit() else t.lower() for t in re.split(r"(\d+)", f.name)]

codes = re.findall(r'code:\s*"([^"]+)"', (root / "js" / "products.js").read_text(encoding="utf-8"))
mapping = {}
for c in codes:
    d = img_dir / c
    files = sorted((f for f in d.iterdir() if f.suffix.lower() in EXTS), key=nat) if d.is_dir() else []
    mapping[c] = [f"assets/images/{c}/{f.name}" for f in files]

out = ("// Tự tạo bởi tools/build-images.py - có thể sửa tay.\n"
       "// Mỗi mã sản phẩm -> danh sách đường dẫn ảnh (ảnh đầu tiên là ảnh đại diện).\n"
       "const PRODUCT_IMAGES = " + json.dumps(mapping, ensure_ascii=False, indent=2) + ";\n")
(root / "js" / "images.js").write_text(out, encoding="utf-8")
print("Đã cập nhật js/images.js:", sum(len(v) > 0 for v in mapping.values()), "/", len(codes), "sản phẩm có ảnh")
