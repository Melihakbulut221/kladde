# Writes Kladde icons and splash screens into the Capacitor Android and iOS projects.
import sys, glob, os
from PIL import Image
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import icons_lib as L
L.FONT = sys.argv[1]
COVER = L.COVER
dens = {"mdpi":1, "hdpi":1.5, "xhdpi":2, "xxhdpi":3, "xxxhdpi":4}
res = "android/app/src/main/res"
for d, k in dens.items():
    n = round(48*k)
    L.icon(n).convert("RGB").save(f"{res}/mipmap-{d}/ic_launcher.png")
    L.icon(n, rounded=True).save(f"{res}/mipmap-{d}/ic_launcher_round.png")
    L.icon(round(108*k), maskable=True).save(f"{res}/mipmap-{d}/ic_launcher_foreground.png")
open(f"{res}/values/ic_launcher_background.xml","w").write('<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#1D2A38</color>\n</resources>\n')
def splash(w, h):
    im = Image.new("RGB", (w, h), COVER)
    s = int(min(w, h) * 0.28)
    ic = L.icon(s, rounded=True)
    im.paste(ic, ((w-s)//2, (h-s)//2), ic)
    return im
for p in glob.glob(f"{res}/drawable*/splash.png") + glob.glob("ios/App/App/Assets.xcassets/Splash.imageset/*.png"):
    w, h = Image.open(p).size
    splash(w, h).save(p)
L.icon(1024).convert("RGB").save("ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png")
print("native assets ok")
