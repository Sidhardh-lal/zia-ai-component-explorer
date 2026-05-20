"""
Read the Figma exec result blob, write all PNGs to public/components/<slug>/<variant>.png,
and emit a manifest JSON for the TS generator.

Usage:
  python3 scripts/save-exports.py <path-to-blob> > scripts/manifest.json
"""
import base64
import json
import os
import struct
import sys
from pathlib import Path


def png_dimensions(b: bytes) -> tuple[int, int]:
    """Read width/height from PNG IHDR (offset 16, 8 bytes big-endian)."""
    if b[:8] != b"\x89PNG\r\n\x1a\n":
        return (0, 0)
    return struct.unpack(">II", b[16:24])


BLOB_PATH = sys.argv[1]
ROOT = Path(__file__).resolve().parents[1]
OUT_DIR = ROOT / "public" / "components"

with open(BLOB_PATH) as f:
    blob = json.load(f)

# blob is the figma_execute envelope; the actual payload is at .result
components = blob["result"] if isinstance(blob, dict) and "result" in blob else blob

# Manual skip-list — slugs that match small icons / table layouts that
# the recursive walk catches but aren't catalog-worthy. Adjust as needed.
SKIP_SLUGS = {
    "close-20-edge",
    "pdf-simple-16-edge",
    # Figma name collision: two COMPONENT_SETs both named "AI-Button-Gradeint".
    # The dedup suffix is the second one's node-id-derived slug — skip it so the
    # catalog shows only one entry.
    "ai-button-gradeint-12296270",
}
components = [c for c in components if c["componentSlug"] not in SKIP_SLUGS]

manifest = []
for c in components:
    comp_slug = c["componentSlug"]
    comp_dir = OUT_DIR / comp_slug
    comp_dir.mkdir(parents=True, exist_ok=True)

    variants_out = []
    for v in c["variants"]:
        png_path = comp_dir / f"{v['slug']}.png"
        png_bytes = base64.b64decode(v["b64"])
        png_path.write_bytes(png_bytes)
        w, h = png_dimensions(png_bytes)
        rel = f"/components/{comp_slug}/{v['slug']}.png"
        # Friendly variant name = take the rightmost property value.
        # Examples:
        #   "State=Normal"               → "Normal"
        #   "Property 1=Button-Large"    → "Button-Large"
        #   "Size=Lg, Tone=Primary"      → "Primary"
        raw = v["name"]
        if "=" in raw:
            last_pair = raw.split(",")[-1].strip()
            friendly = last_pair.split("=", 1)[-1].strip()
        else:
            friendly = raw
        variants_out.append({
            "id": v["slug"],
            "name": friendly,
            "rawName": raw,
            "figmaNodeId": v["figmaNodeId"],
            "thumbnail": rel,
            # Intrinsic export size at 4x. Divide by 4 at render for the
            # "1x" display size; the bitmap stays sharp on Retina/2x.
            "intrinsicWidth": w,
            "intrinsicHeight": h,
            "props": v.get("props"),
        })

    manifest.append({
        "slug": comp_slug,
        "name": c["componentName"],
        "category": c["category"],
        "pageName": c["pageName"],
        "figmaNodeId": c["figmaNodeId"],
        "type": c["type"],
        "variants": variants_out,
    })

print(json.dumps(manifest, indent=2))
