# Draws the Kladde app icon (hardcover diary: cover, elastic band, ribbon, "K").
import sys
from PIL import Image, ImageDraw, ImageFont
FONT = sys.argv[1]; OUT = sys.argv[2]
COVER, PAPER, RED, BAND = (29,42,56), (253,253,251), (192,38,43), (12,18,26)
def icon(size, maskable=False, rounded=False):
    S = 1024
    im = Image.new("RGBA", (S, S), COVER + (255,))
    d = ImageDraw.Draw(im)
    pad = 120 if maskable else 0
    # page edges peeking out on the right
    d.rectangle([S-150+pad//3, 70+pad, S-110+pad//3, S-70-pad], fill=(214,220,230))
    # elastic band
    d.rectangle([S-250, 0, S-205, S], fill=BAND)
    # ribbon
    x = 330
    d.polygon([(x, 0), (x+70, 0), (x+70, 330+pad//2), (x+35, 290+pad//2), (x, 330+pad//2)], fill=RED)
    f = ImageFont.truetype(FONT, 560 if not maskable else 470)
    d.text((S*0.42, S*0.56), "K", font=f, fill=PAPER, anchor="mm")
    im = im.resize((size, size), Image.LANCZOS)
    if rounded:
        m = Image.new("L", (size, size), 0); ImageDraw.Draw(m).rounded_rectangle([0,0,size-1,size-1], radius=int(size*0.22), fill=255)
        im.putalpha(m)
    return im
icon(1024).convert("RGB").save(f"{OUT}/icon-1024.png")
icon(512).save(f"{OUT}/icon-512.png"); icon(192).save(f"{OUT}/icon-192.png")
icon(512, maskable=True).save(f"{OUT}/icon-maskable-512.png")
icon(180).convert("RGB").save(f"{OUT}/apple-touch-icon.png")
icon(32, rounded=True).save(f"{OUT}/favicon-32.png")
print("icons ok")
