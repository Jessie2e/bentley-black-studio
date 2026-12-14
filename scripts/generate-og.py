"""Render the approved Bentley stage photo into the site's social sharing card.

Run with Pillow: PYTHONPATH=/path/to/pillow python3 scripts/generate-og.py
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public/assets/bentley-social-2026.jpg"
PHOTO = ROOT / "public/assets/bentleyonstage-sparkly.jpg"
GEORGIA = "/System/Library/Fonts/Supplemental/Georgia.ttf"
SANS = "/System/Library/Fonts/HelveticaNeue.ttc"

navy = (12, 34, 59)
gold = (198, 163, 107)
card = Image.new("RGB", (1200, 630), navy)
portrait = ImageOps.fit(Image.open(PHOTO).convert("RGB"), (530, 630), centering=(0.5, 0.34))
card.paste(portrait, (670, 0))
fade = Image.new("RGBA", (330, 630), (0, 0, 0, 0))
fade.putalpha(Image.new("L", (330, 630)))
fade_pixels = fade.load()
for x in range(330):
    alpha = round(255 * (1 - x / 330) ** 1.6)
    for y in range(630):
        fade_pixels[x, y] = (*navy, alpha)
card.paste(fade, (540, 0), fade)

draw = ImageDraw.Draw(card)
serif = ImageFont.truetype(GEORGIA, 70)
sans = ImageFont.truetype(SANS, 21)
small = ImageFont.truetype(SANS, 17)
draw.rectangle((72, 88, 130, 91), fill=gold)
draw.text((148, 70), "MEMPHIS  ·  TENNESSEE", font=small, fill=gold, stroke_width=0)
draw.text((70, 159), "THE BENTLEY", font=serif, fill="white")
draw.text((70, 249), "BLACK STUDIO", font=serif, fill="white")
draw.rectangle((72, 353, 602, 355), fill=gold)
draw.text((72, 405), "VOCAL  ·  ACTING  ·  MUSICAL THEATRE", font=small, fill=gold)
draw.text((72, 460), "Individualized performing arts coaching", font=sans, fill="white")
draw.text((72, 548), "THE ART OF BECOMING", font=small, fill=(215, 227, 239))
card.save(OUT, quality=85, optimize=True, progressive=True)
print(f"{OUT}: {card.width} x {card.height}, {OUT.stat().st_size} bytes")
