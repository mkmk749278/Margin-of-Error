#!/usr/bin/env python3
"""Transformer steel: three 1280x720 thumbnails for Test & Compare (PLAYBOOK §13.3, §13.7), one per locked title (brief.md).

r05 (owner, 29 NOV 2026): documentary photography, not graphic slides.
  - Every picture is a frame pulled from the RAW source clip (Drive lpt-goes-steel/footage/, render-media/broll/,
    render-media/pages/), never a composited Remotion frame (no scrim, HUD, CG coil or credit strip baked in).
  - Natural exposure and highlight roll-off: a light grade only, and a soft local gradient behind the words, no
    full-frame dark scrim.
  - No credit strips, source chips or honesty labels on the thumbnail: illegible at 168 px and under the duration
    badge. Credits and labels stay in the film and the description (media_manifest.csv).
  - No red: white, warm amber, steel cyan.
Built at 2560x1440 and downsampled (§13.3).

  scripts/gdrive_pull.sh lpt-goes-steel/footage films/lpt-goes-steel/assets/raw/footage
  (plus render-media/broll/us_fort_randall_lpt_install_pd.mp4 and render-media/pages/goes232_p001.jpg into assets/raw/)
  python3 films/lpt-goes-steel/youtube/make_thumbnails.py films/lpt-goes-steel/assets/raw films/lpt-goes-steel/release

A  920 MM / NEED 932+        BPA 500 kV transformer on rails, Custer Substation, WA (public domain), 1.0 s (C07, C16)
B  ONLY 1 MILL / STOPS AT 920 MM   UHP electric arc furnace, Slovenia (CC BY 3.0), 16.6 s (C10, C07)
C  NATIONAL SECURITY / 2020  Commerce 232 report cover over the Fort Randall Dam LPT install at sunset (USACE, DVIDS,
                             public domain), 0.5 s, cropped left of the telehandler and its logos (C13)
"""
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageEnhance, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parents[3]
BOLD = str(ROOT / "public/fonts/Inter-700.woff2")
MONO = str(ROOT / "public/fonts/JetBrainsMono-700.woff2")
W, H = 2560, 1440
WHITE = (248, 250, 252)
AMBER = (245, 158, 11)
GOLD = (252, 196, 64)
CYAN = (56, 189, 248)
VOID = (10, 13, 18)


def grab(clip: Path, t: float) -> Image.Image:
    """One frame of a raw clip, lossless."""
    with tempfile.TemporaryDirectory() as d:
        p = Path(d) / "f.png"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(t), "-i", str(clip), "-frames:v", "1", str(p)], check=True)
        return Image.open(p).convert("RGB")


def fill(im: Image.Image, box) -> Image.Image:
    """Crop a box (source pixels) and scale it to fill the 2x canvas."""
    return im.crop(box).resize((W, H), Image.LANCZOS)


def grade(im: Image.Image, contrast=1.0, colour=1.0, bright=1.0, warm=0.0, lift=0) -> Image.Image:
    """A light photographic grade: contrast, saturation, exposure, a warm/cool balance, a toe lift for the shadows."""
    im = ImageEnhance.Brightness(im).enhance(bright)
    im = ImageEnhance.Contrast(im).enhance(contrast)
    im = ImageEnhance.Color(im).enhance(colour)
    if warm or lift:
        r, g, b = im.split()
        r = r.point(lambda v: min(255, int(lift + v * (1 - lift / 255) * (1 + warm))))
        g = g.point(lambda v: min(255, int(lift + v * (1 - lift / 255))))
        b = b.point(lambda v: min(255, int(lift + v * (1 - lift / 255) * (1 - warm))))
        im = Image.merge("RGB", (r, g, b))
    return im


def soft_roll(im: Image.Image, knee=215) -> Image.Image:
    """Highlight roll-off: compress values above the knee so sky and molten metal hold detail instead of clipping."""
    lut = [v if v <= knee else int(knee + (255 - knee) * (1 - (1 - (v - knee) / (255 - knee)) ** 1.6) * 0.96) for v in range(256)]
    return im.point(lut * 3)


def local_shade(out: Image.Image, box, strength=150, blur=220) -> None:
    """A soft, local darkening behind the words only: a blurred rounded block, never a full-frame scrim."""
    m = Image.new("L", (W, H), 0)
    ImageDraw.Draw(m).rounded_rectangle(box, radius=120, fill=strength)
    m = m.filter(ImageFilter.GaussianBlur(blur))
    shade = Image.new("RGB", (W, H), VOID)
    out.paste(shade, (0, 0), m)


def edge_vignette(out: Image.Image, strength=70) -> None:
    m = Image.new("L", (W, H), 0)
    ImageDraw.Draw(m).rectangle((0, 0, W, H), outline=255, width=60)
    m = m.filter(ImageFilter.GaussianBlur(260)).point(lambda v: int(v * strength / 255))
    out.paste(Image.new("RGB", (W, H), VOID), (0, 0), m)


def words(out: Image.Image, text: str, size: int, colour, x: int, y: int, anchor="la", stroke=None) -> tuple:
    """Heavy Inter (700 plus a same-colour stroke), a tight hard shadow for edge separation and a soft drop shadow."""
    font = ImageFont.truetype(BOLD, size)
    s = stroke if stroke is not None else max(3, size // 34)
    soft = Image.new("L", (W, H), 0)
    ImageDraw.Draw(soft).text((x + size // 40, y + size // 22), text, font=font, fill=200, stroke_width=s + 6, anchor=anchor)
    soft = soft.filter(ImageFilter.GaussianBlur(size // 9))
    out.paste(Image.new("RGB", (W, H), (0, 0, 0)), (0, 0), soft)
    hard = Image.new("L", (W, H), 0)
    ImageDraw.Draw(hard).text((x + 4, y + 7), text, font=font, fill=235, stroke_width=s + 2, anchor=anchor)
    hard = hard.filter(ImageFilter.GaussianBlur(3))
    out.paste(Image.new("RGB", (W, H), (0, 0, 0)), (0, 0), hard)
    d = ImageDraw.Draw(out)
    d.text((x, y), text, font=font, fill=colour, stroke_width=s, stroke_fill=colour, anchor=anchor)
    return d.textbbox((x, y), text, font=font, stroke_width=s, anchor=anchor)


def pill(out: Image.Image, text: str, x: int, y: int, size=74, colour=VOID, bg=GOLD) -> tuple:
    """A clean solid pill with one short line (mono, dark on amber): reads at 168 px as a single bar."""
    font = ImageFont.truetype(MONO, size)
    tw = font.getlength(text)
    pad_x, pad_y = 44, 26
    box = (x, y, int(x + tw + pad_x * 2), int(y + size + pad_y * 2))
    sh = Image.new("L", (W, H), 0)
    ImageDraw.Draw(sh).rounded_rectangle((box[0] + 6, box[1] + 14, box[2] + 6, box[3] + 14), radius=22, fill=190)
    out.paste(Image.new("RGB", (W, H), (0, 0, 0)), (0, 0), sh.filter(ImageFilter.GaussianBlur(18)))
    d = ImageDraw.Draw(out)
    d.rounded_rectangle(box, radius=22, fill=bg)
    d.text((x + pad_x, y + pad_y - size * 0.06), text, font=font, fill=colour)
    return box


def thumb_a(raw: Path) -> Image.Image:
    """Main: America Has One Transformer Steel Mill. Its Coils Stop at 920 mm."""
    src = grab(raw / "footage/hero_01_bpa_500kv_transformer_pd.mp4", 1.0)  # 1280x720, the worker in the blue hard hat
    out = fill(src, (90, 0, 1280, 669))  # trims the lift arm and the ladder at the left edge
    out = soft_roll(grade(out, contrast=1.10, colour=1.18, bright=1.02, warm=0.03))
    # the left third over the sky and the yard lattice: a soft local shade, the worker and the tank stay in daylight
    local_shade(out, (-200, 60, 1080, 860), strength=120, blur=200)
    edge_vignette(out, 60)
    words(out, "920 MM", 300, WHITE, 90, 110)
    words(out, "NEED 932+", 214, GOLD, 96, 470)
    return out


def thumb_b(raw: Path) -> Image.Image:
    """Challenger: Transformer Shortage: America's One Core-Steel Mill Stops at 920 mm."""
    src = grab(raw / "footage/broll/broll_03_uhp_steel_furnace_ccby3.mp4", 16.6)  # 1280x720, the spark shower
    out = fill(src, (40, 40, 1160, 670))
    out = soft_roll(grade(out, contrast=1.16, colour=1.12, bright=1.10, warm=0.04, lift=4), knee=200)
    local_shade(out, (-200, 0, 1250, 760), strength=130, blur=200)
    edge_vignette(out, 50)
    bb = words(out, "ONLY", 250, WHITE, 100, 80)
    one = words(out, "1", 330, GOLD, 96, bb[3] + 40)
    words(out, "MILL", 330, WHITE, one[2] + 40, bb[3] + 40)
    pill(out, "STOPS AT 920 MM", 104, 860, size=128)
    return out


def report_cover(raw: Path) -> Image.Image:
    """The 232 report's cover, trimmed to the page itself (no scan border, no clipped top rule) and a hair of margin."""
    page = Image.open(raw / "goes232_p001.jpg").convert("RGB")
    # trim to content with the page's own white margin kept even on all four sides
    bg = Image.new("RGB", page.size, (255, 255, 255))
    bbox = ImageChops.difference(page, bg).convert("L").point(lambda v: 255 if v > 24 else 0).getbbox()
    m = 150
    x0, y0, x1, y1 = bbox
    # stop above the folio ("- 1 -"): the cover reads as a cover
    bottom = int(page.height * 0.875)
    crop = page.crop((max(0, x0 - m), max(0, y0 - m), min(page.width, x1 + m), bottom))
    paper = Image.new("RGB", crop.size, (243, 244, 246))
    return Image.blend(crop, paper, 0.12)


def thumb_c(raw: Path) -> Image.Image:
    """Challenger: The 2020 Transformer Security Report: US Core Steel Stops at 920 mm."""
    src = grab(raw / "us_fort_randall_lpt_install_pd.mp4", 0.5)  # 1920x1080, sunset; the telehandler is right of x 1150
    out = fill(src, (0, 0, 1130, 636))  # left of the telehandler and above the yellow machine behind the tank
    out = soft_roll(grade(out, contrast=1.06, colour=1.14, bright=1.14, warm=0.03, lift=8))
    local_shade(out, (1400, 120, 2760, 1300), strength=110, blur=220)
    local_shade(out, (-200, 100, 900, 1400), strength=70, blur=180)
    edge_vignette(out, 55)
    # the cover on a soft, realistic drop shadow, a slight desk tilt
    rep = report_cover(raw)
    th = 1120
    rep = rep.resize((int(rep.width * th / rep.height), th), Image.LANCZOS)
    rep = rep.convert("RGBA").rotate(2.2, resample=Image.BICUBIC, expand=True)
    x, y = 110, (H - rep.height) // 2 + 10
    a = rep.split()[3]
    sh = Image.new("L", (W, H), 0)
    sh.paste(a.point(lambda v: int(v * 0.85)), (x + 26, y + 40))
    out.paste(Image.new("RGB", (W, H), (0, 0, 0)), (0, 0), sh.filter(ImageFilter.GaussianBlur(34)))
    sh2 = Image.new("L", (W, H), 0)
    sh2.paste(a.point(lambda v: int(v * 0.5)), (x + 6, y + 10))
    out.paste(Image.new("RGB", (W, H), (0, 0, 0)), (0, 0), sh2.filter(ImageFilter.GaussianBlur(8)))
    out.paste(rep.convert("RGB"), (x, y), a)
    rx = W - 90
    words(out, "NATIONAL", 200, WHITE, rx, 170, anchor="ra")
    words(out, "SECURITY", 200, WHITE, rx, 405, anchor="ra")
    words(out, "2020", 320, GOLD, rx, 690, anchor="ra")
    return out


def no_red(im: Image.Image) -> float:
    """Share of strongly red pixels the overlays could have added (a gate, not a filter)."""
    small = im.resize((320, 180)).convert("RGB")
    px = [small.getpixel((x, y)) for y in range(180) for x in range(320)]
    return sum(1 for r, g, b in px if r > 170 and g < 80 and b < 80) / len(px)


def main() -> int:
    raw, dst = Path(sys.argv[1]), Path(sys.argv[2])
    dst.mkdir(parents=True, exist_ok=True)
    built = []
    for name, fn in (("thumb_a_920mm", thumb_a), ("thumb_b_12mm_gap", thumb_b), ("thumb_c_national_security", thumb_c)):
        im = fn(raw).resize((1280, 720), Image.LANCZOS)
        im.save(dst / f"{name}.jpg", quality=94, optimize=True)
        built.append(im)
        print(dst / f"{name}.jpg", (dst / f"{name}.jpg").stat().st_size, f"red {no_red(im):.4f}")
    # 168 px mobile check: each thumbnail at YouTube's smallest list size, at 1x, next to a 2x enlargement of that tiny
    # copy (so the sheet itself is readable on a phone); the dark tile in the corner is the duration badge's footprint.
    tw, thh = 168, 94
    cols = []
    for im in built:
        t = im.resize((tw, thh), Image.LANCZOS)
        d = ImageDraw.Draw(t)
        d.rounded_rectangle((tw - 38, thh - 16, tw - 3, thh - 3), radius=2, fill=(0, 0, 0))
        d.text((tw - 35, thh - 15), "14:28", font=ImageFont.truetype(MONO, 9), fill=(255, 255, 255))
        cols.append(t)
    pad = 24
    sheet = Image.new("RGB", (pad * 3 + tw + tw * 4, pad + (thh * 4 + pad) * 3), (15, 15, 15))
    for i, t in enumerate(cols):
        y = pad + i * (thh * 4 + pad)
        sheet.paste(t, (pad, y + (thh * 4 - thh) // 2))
        sheet.paste(t.resize((tw * 4, thh * 4), Image.NEAREST), (pad * 2 + tw, y))
    sheet.save(dst / "thumbs_168px_check.png")
    print(dst / "thumbs_168px_check.png")
    return 0


if __name__ == "__main__":
    sys.exit(main())
