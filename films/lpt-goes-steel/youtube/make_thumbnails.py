#!/usr/bin/env python3
"""Transformer steel: three 1280x720 thumbnails for Test & Compare (PLAYBOOK §13.3, §13.7), one per locked title (brief.md).

Every picture is a frame of the film itself (the LptSteel composition at 2x, the master's own picture), cropped and
scaled only; honesty labels kept where a reconstruction is shown. No red anywhere (owner, 28 NOV 2026: no red on the
company's number). Built at 2560x1440 and downsampled.

  node scripts/stills.mjs LptSteel FRAMES 90,1000,7122,11810,25560,40890 --scale 1.3333
  python3 films/lpt-goes-steel/youtube/make_thumbnails.py FRAMES films/lpt-goes-steel/youtube

A  920 MM / NEED 932+   a real 500 kV transformer (BPA, public domain) beside the coil with its two lines (C07, C16)
B  12+ MM GAP           the Section 232 report's width line with its attribution in the crop, over the coil edge (C16, C35)
C  NATIONAL SECURITY    the 232 report's cover over a real substation (DVIDS, public domain) (C13, C10)
Drawing helpers shared with films/titan/youtube/make_thumbnails.py.
"""
import importlib.util
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[3]
spec = importlib.util.spec_from_file_location("tt", ROOT / "films/titan/youtube/make_thumbnails.py")
tt = importlib.util.module_from_spec(spec)
spec.loader.exec_module(tt)
W, H, VOID, AMBER, CYAN, INK = tt.W, tt.H, tt.VOID, tt.AMBER, tt.CYAN, tt.INK


def img(frames: Path, n: int, box=None) -> Image.Image:
    im = Image.open(frames / f"f{n:06d}.jpg").convert("RGBA")
    return im.crop(box) if box else im


def cover(im: Image.Image, w: int, h: int) -> Image.Image:
    s = max(w / im.width, h / im.height)
    im = im.resize((int(im.width * s + 0.5), int(im.height * s + 0.5)), Image.LANCZOS)
    x, y = (im.width - w) // 2, (im.height - h) // 2
    return im.crop((x, y, x + w, y + h))


def fade_right(out: Image.Image, x0: int, x1: int, alpha=255) -> None:
    g = Image.new("L", (W, 1))
    for xx in range(W):
        g.putpixel((xx, 0), int(alpha * min(1, max(0, (xx - x0) / max(1, x1 - x0)))))
    p = Image.new("RGBA", (W, H), VOID + (255,))
    p.putalpha(g.resize((W, H)))
    out.alpha_composite(p)


def thumb_a(fr: Path) -> Image.Image:
    """Main: America Has One Transformer Steel Mill. Its Coils Stop at 920 mm."""
    out = tt.base()
    lpt = cover(img(fr, 90, (700, 150, 2560, 1300)), 1260, H)
    out.alpha_composite(lpt, (0, 0))
    fade_right(out, 820, 1260)
    coil = img(fr, 7122, (180, 0, 2020, 1290))
    coil = tt.fit_into(coil, 1500, 1290)
    out.alpha_composite(coil, (W - coil.width - 10, 150))
    tt.heavy(out, "920 MM", 260, CYAN, 80, 560, glow=CYAN)
    tt.heavy(out, "NEED 932+", 200, AMBER, 80, 860)
    tt.chip(out, "RECONSTRUCTION · TRAN-COR H TABLE 7 · 232 REPORT P. 104", W - 70, H - 150, colour=INK, size=36, right=True)
    tt.chip(out, "500 KV TRANSFORMER · BPA", 70, H - 150, colour=INK, size=36)
    tt.vignette(out)
    return out.resize((1280, 720), Image.LANCZOS)


def thumb_b(fr: Path) -> Image.Image:
    """Challenger: Transformer Shortage: America's One Core-Steel Mill Stops at 920 mm."""
    out = tt.base()
    coil = cover(img(fr, 11810, (0, 140, 1400, 1300)), W, H)
    out.alpha_composite(coil.filter(ImageFilter.GaussianBlur(2)))
    dim = Image.new("RGBA", (W, H), VOID + (110,))
    out.alpha_composite(dim)
    page = tt.fit_into(img(fr, 1000, (230, 170, 2420, 660)), 2300, 640)
    tt.panel(out, page, (W - page.width) // 2, 90)
    tt.heavy(out, "12+ MM GAP", 300, AMBER, W // 2, 900, glow=AMBER, anchor="c")
    tt.chip(out, "RECONSTRUCTION · GAP NOT TO SCALE", W - 70, H - 140, colour=INK, size=36, right=True)
    tt.vignette(out)
    return out.resize((1280, 720), Image.LANCZOS)


def thumb_c(fr: Path) -> Image.Image:
    """Challenger: The 2020 Transformer Security Report: US Core Steel Stops at 920 mm."""
    out = tt.base()
    sub = cover(img(fr, 40890, (0, 0, 2560, 1360)), W, H)
    out.alpha_composite(sub)
    out.alpha_composite(Image.new("RGBA", (W, H), VOID + (90,)))
    rep = img(fr, 25560, (740, 135, 1800, 1420))
    rep = tt.fit_into(rep, 900, 1320)
    tt.panel(out, rep, 90, (H - rep.height) // 2)
    x = W - 90
    tt.heavy(out, "NATIONAL", 230, INK, x, 170, anchor="r")
    tt.heavy(out, "SECURITY", 230, INK, x, 430, anchor="r")
    tt.heavy(out, "2020", 300, AMBER, x, 720, glow=AMBER, anchor="r")
    tt.chip(out, "US COMMERCE · 232 REPORT · 15 OCT 2020", x, H - 150, colour=INK, size=40, right=True)
    tt.vignette(out)
    return out.resize((1280, 720), Image.LANCZOS)


def main() -> int:
    frames, dst = Path(sys.argv[1]), Path(sys.argv[2])
    dst.mkdir(parents=True, exist_ok=True)
    for name, fn in (("thumb_a_920mm", thumb_a), ("thumb_b_12mm_gap", thumb_b), ("thumb_c_national_security", thumb_c)):
        im = fn(frames).convert("RGB")
        im.save(dst / f"{name}.jpg", quality=94, optimize=True)
        im.resize((168, 94), Image.LANCZOS).save(frames / f"{name}_168.png")
        print(dst / f"{name}.jpg", (dst / f"{name}.jpg").stat().st_size)
    return 0


if __name__ == "__main__":
    sys.exit(main())
