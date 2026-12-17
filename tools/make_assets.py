#!/usr/bin/env python3
"""Generate assets/print.png and assets/demo.gif (PIL only).

The artwork mirrors the real page: dark premium workshop, copper neon,
a restoration bench with labelled trays, readiness bars — one tray
blocked in red (sacred reference without community consent).
Deterministic: fixed fictional demo numbers.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"

BG = (20, 11, 6)
PANEL = (52, 30, 16)
PANEL2 = (74, 42, 20)
LINE = (90, 54, 32)
COPPER = (224, 138, 76)
COPPER2 = (180, 95, 42)
PATINA = (78, 205, 196)
TEXT = (253, 232, 215)
MUTED = (201, 155, 120)
RED = (248, 113, 113)
YELLOW = (250, 204, 21)

# (name, readiness, band, weeks, units) — the deterministic demo
PROJECTS = [
    ("Copper Repoussé Tray", 96, "ready", 10, 250),
    ("Woven Story Cloth", 86, "ready", 12, 310),
    ("Ceremonial Mask Study", 27, "blocked", 19, 450),
    ("Clay Water Jar", 59, "almost", 10, 195),
    ("Sacred Chant Archive", 94, "ready", 14, 360),
    ("Paper Kite Festival", 53, "research", 7, 110),
]
BAND_COLOR = {"ready": COPPER, "almost": (237, 162, 106),
              "research": YELLOW, "blocked": RED}


def font(size, bold=False):
    names = (["DejaVuSans-Bold.ttf"] if bold else ["DejaVuSans.ttf"])
    for base in ("/usr/share/fonts/truetype/dejavu/", "/usr/share/fonts/"):
        for name in names:
            try:
                return ImageFont.truetype(base + name, size)
            except OSError:
                pass
    return ImageFont.load_default()


def rounded(d, box, radius, **kw):
    d.rounded_rectangle(box, radius=radius, **kw)


def draw_scene(progress=1.0, highlight=-1):
    """progress 0..1 animates the readiness bars (for the GIF)."""
    W, H = 1200, 760
    img = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(img, "RGBA")
    # warm glows
    d.ellipse([820, -260, 1420, 240], fill=(74, 36, 16, 120))
    d.ellipse([-260, 180, 320, 620], fill=(44, 23, 11, 110))

    # header: copper vessel + title + language pills
    d.rounded_rectangle([52, 40, 104, 58], radius=5, outline=COPPER, width=4)
    d.polygon([(44, 58), (112, 58), (104, 138), (52, 138)], outline=COPPER, width=4)
    d.polygon([(50, 112), (106, 112), (104, 138), (52, 138)], fill=PATINA + (90,))
    d.ellipse([66, 76, 90, 100], outline=TEXT, width=3)
    d.text((132, 44), "ARA 1309", font=font(40, True), fill=COPPER)
    d.text((132, 92), "Cultural Heritage Atelier", font=font(30, True), fill=TEXT)
    d.text((132, 130), "Consent before craft — a restoration bench for heritage-inspired projects.",
           font=font(17), fill=MUTED)
    for i, lang in enumerate(["EN", "PT", "ES"]):
        x = 980 + i * 62
        rounded(d, [x, 48, x + 54, 84], 18,
                fill=COPPER if i == 0 else PANEL, outline=LINE, width=2)
        d.text((x + 27, 66), lang, font=font(16, True), anchor="mm",
               fill=(42, 20, 5) if i == 0 else MUTED)

    # restoration bench (hero): tool chips, benchtop, legs
    rounded(d, [44, 176, 1156, 322], 20, fill=PANEL + (235,), outline=LINE, width=2)
    d.text((66, 192), "ON THE BENCH TODAY", font=font(14, True), fill=COPPER)
    techniques = ["repoussé", "backstrap loom", "wood carving",
                  "coil building", "audio docs", "bamboo & paper"]
    for i, (proj, tech) in enumerate(zip(PROJECTS, techniques)):
        x = 66 + i * 182
        rounded(d, [x, 220, x + 168, 272], 12, fill=PANEL2, outline=LINE, width=1)
        d.text((x + 12, 230), tech, font=font(15, True), fill=TEXT)
        d.text((x + 12, 252), f"{proj[1]}/100 · {proj[2]}", font=font(13),
               fill=BAND_COLOR[proj[2]])
    d.rectangle([44, 292, 1156, 306], fill=COPPER2)
    d.rectangle([70, 306, 84, 322], fill=(74, 42, 20))
    d.rectangle([1116, 306, 1130, 322], fill=(74, 42, 20))

    # stats row
    stats = [("69.2/100", "Average readiness"), ("72", "Weeks (sequential)"),
             ("1675", "Budget (units)"), ("12", "Active alerts")]
    for i, (v, k) in enumerate(stats):
        x = 44 + i * 282
        rounded(d, [x, 340, x + 266, 424], 18, fill=PANEL + (235,), outline=LINE, width=2)
        d.text((x + 20, 354), v, font=font(34, True), fill=COPPER)
        d.text((x + 20, 396), k, font=font(15), fill=MUTED)

    # project trays
    for i, (name, readiness, band, weeks, units) in enumerate(PROJECTS):
        col, row = i % 3, i // 3
        x, y = 44 + col * 376, 448 + row * 148
        w, h = 360, 134
        edge = RED if band == "blocked" else COPPER2
        if i == highlight:
            rounded(d, [x - 4, y - 4, x + w + 4, y + h + 4], 18, outline=COPPER, width=3)
        rounded(d, [x, y, x + w, y + h], 16, fill=PANEL + (240,), outline=LINE, width=2)
        d.rectangle([x + 2, y + 2, x + w - 2, y + 8], fill=edge)
        d.text((x + 18, y + 16), name, font=font(18, True), fill=TEXT)
        d.text((x + 18, y + 44), str(readiness), font=font(36, True),
               fill=BAND_COLOR[band])
        d.text((x + 86, y + 62), f"readiness · {band}", font=font(15), fill=MUTED)
        # meter
        rounded(d, [x + 18, y + 92, x + w - 18, y + 102], 5, fill=(42, 23, 11))
        filled = int((w - 36) * readiness / 100 * progress)
        if filled > 8:
            rounded(d, [x + 18, y + 92, x + 18 + filled, y + 102], 5,
                    fill=BAND_COLOR[band])
        d.text((x + 18, y + 108), f"{weeks} weeks · {units} units",
               font=font(14), fill=MUTED)
    return img


def main():
    ASSETS.mkdir(exist_ok=True)
    draw_scene(1.0).save(ASSETS / "print.png")
    frames = []
    for step in range(12):
        progress = min(1.0, (step + 1) / 8)
        highlight = step % len(PROJECTS) if step >= 6 else -1
        frames.append(draw_scene(progress, highlight).resize((800, 507)))
    frames[0].save(ASSETS / "demo.gif", save_all=True, append_images=frames[1:],
                   duration=260, loop=0)
    print("wrote assets/print.png and assets/demo.gif")


if __name__ == "__main__":
    main()
