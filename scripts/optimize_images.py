"""Generate responsive AVIF/WebP variants + LQIP placeholders and a JSON manifest.
Usage: python3 -I optimize_images.py <src_dir> <public_dir> <manifest_out>
"""
import base64, io, json, os, sys
from PIL import Image, ImageOps

Image.MAX_IMAGE_PIXELS = None
SRC, PUB, MANIFEST = sys.argv[1:4]

# slug, source file, alt text, collection, credit, hero (bigger max width)
ASSETS = [
    ("alpine-hut-peaks", "sarmat-batagov-3OnNzf7eayk-unsplash.jpg", "Wooden hut in a golden alpine meadow beneath jagged rock peaks and drifting cloud", "peaks", "Sarmat Batagov / Unsplash", True),
    ("mountain-cloud-summit", "pexels-pakkontrack-40855292.jpg", "Rugged mountain summit wrapped in warm drifting cloud", "peaks", "pakkontrack / Pexels", True),
    ("hilltop-viewpoint", "premium_photo-1795566615139-f76a821f664a.avif", "Traveller sitting on a wooden deck looking toward a hazy mountain at sunrise", "peaks", "Unsplash+", False),
    ("alpine-lake-shore", "pexels-yashbhardwaj18-39686789.jpg", "Turquoise alpine lake with a pebble shore, pine forest and snow-dusted peaks", "lakes", "yashbhardwaj18 / Pexels", True),
    ("treeline-reflection", "pexels-imangholamiyan-39947319.jpg", "Bare trees mirrored in still teal water", "lakes", "imangholamiyan / Pexels", True),
    ("coast-long-exposure", "petra-reid-HjpdJvX6A3o-unsplash.jpg", "Long-exposure sea and green headland under a soft dusk sky", "lakes", "Petra Reid / Unsplash", True),
    ("breaking-waves-sail", "pexels-selimkrdy-38817214.jpg", "Waves breaking over dark rocks on an emerald sea with a distant sailboat", "coast", "selimkrdy / Pexels", True),
    ("palm-blue-sky", "pexels-rupinder-singh-2744173-11837401.jpg", "Lone palm tree leaning into a clear blue sky with a daytime moon", "coast", "Rupinder Singh / Pexels", True),
    ("autumn-forest-road", "pexels-tobiandchris-18968110.jpg", "Gravel road curving through a pine forest lit by golden autumn larches", "forests", "tobiandchris / Pexels", True),
    ("autumn-canopy", "pexels-nbasak-34469327.jpg", "Looking up through orange autumn maple leaves to a blue sky", "forests", "nbasak / Pexels", True),
    ("berries-distant-spire", "pexels-kathleen-e-691078112-39931212.jpg", "Red berries framing a distant spire above autumn trees", "forests", "Kathleen E / Pexels", True),
    ("deer-at-dusk", "michal-petras-aFWjvl5FqwA-unsplash.jpg", "A herd of deer crossing a green field beneath a pink dusk sky", "wild", "Michal Petras / Unsplash", True),
    ("goldfinches-thistle", "matsvei-liatkouski-RvTYxm3rrws-unsplash.jpg", "Goldfinches perched on frosted thistle stems", "wild", "Matsvei Liatkouski / Unsplash", True),
    ("grass-silhouette", "anna-khromova-0Jt-aK-2ev0-unsplash.jpg", "Wild grass seed heads silhouetted against a soft grey sky", "wild", "Anna Khromova / Unsplash", True),
    ("window-to-meadow", "sumaid-pal-singh-bakshi-iYhnjjzrRMI-unsplash.jpg", "Artwork: a circular opening in a concrete wall framing green rolling hills", "about", "Sumaid Pal Singh Bakshi / Unsplash", True),
]

WIDTHS = [480, 960, 1440, 2048]
HERO_EXTRA = 2560

manifest = {}
for slug, fname, alt, coll, credit, hero in ASSETS:
    path = os.path.join(SRC, fname)
    im = Image.open(path)
    im = ImageOps.exif_transpose(im).convert("RGB")
    W, H = im.size
    # Downscale gigantic originals once to speed things up
    cap = HERO_EXTRA if hero else 2048
    if W > cap * 1.5:
        im.thumbnail((cap * 1.5, cap * 1.5 * H / W), Image.LANCZOS)
    widths = [w for w in WIDTHS + ([HERO_EXTRA] if hero else []) if w < im.size[0]] or [im.size[0]]
    if im.size[0] not in widths and im.size[0] <= cap and im.size[0] - widths[-1] > 100:
        widths.append(im.size[0])
    outdir = os.path.join(PUB, "media", "images", slug)
    os.makedirs(outdir, exist_ok=True)
    for w in widths:
        h = round(im.size[1] * w / im.size[0])
        r = im.resize((w, h), Image.LANCZOS)
        r.save(os.path.join(outdir, f"{slug}-{w}.avif"), quality=58, speed=6)
        r.save(os.path.join(outdir, f"{slug}-{w}.webp"), quality=80, method=5)
    # LQIP
    t = im.copy(); t.thumbnail((24, 24))
    buf = io.BytesIO(); t.save(buf, "WEBP", quality=50)
    lqip = "data:image/webp;base64," + base64.b64encode(buf.getvalue()).decode()
    # dominant colour
    dom = im.resize((1, 1), Image.LANCZOS).getpixel((0, 0))
    manifest[slug] = {
        "slug": slug, "source": fname, "alt": alt, "collection": coll, "credit": credit,
        "width": W, "height": H, "ratio": round(W / H, 4), "widths": widths,
        "base": f"/media/images/{slug}/{slug}", "lqip": lqip, "color": "#%02x%02x%02x" % dom,
    }
    print(slug, (W, H), widths)

with open(MANIFEST, "w") as f:
    json.dump(manifest, f, indent=1)
