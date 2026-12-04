"""Cut a portrait out of a plain, light studio background (white / light grey wall).

Usage:
    pip install pillow numpy
    python scripts/remove-bg.py path/to/photo.jpg  [output.webp]

Default output: public/assets/hero-portrait.webp (+ a .png copy), cropped to the subject,
with soft anti-aliased edges and the background colour removed from edge pixels.

How it works: the background colour is estimated from the image border, then every pixel that is
close to it AND connected to the border is flood-filled as background. Enclosed areas (inside
glasses, gaps between arm and body) are only removed when they are large and clearly background.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

src = Path(sys.argv[1])
out = Path(sys.argv[2]) if len(sys.argv) > 2 else Path('public/assets/hero-portrait.webp')

img = Image.open(src)
if img.mode in ('RGBA', 'LA', 'P'):
    # Already has transparency: flatten on white so transparent pixels read as wall, not black.
    img = img.convert('RGBA')
    flat = Image.new('RGBA', img.size, (255, 255, 255, 255))
    flat.alpha_composite(img)
    img = flat
img = img.convert('RGB')
rgb = np.asarray(img).astype(np.float32)
h, w, _ = rgb.shape

# Background model: the wall colour, sampled only from bright border pixels (the subject often
# touches the bottom/side edges, so a plain border median would pick up the clothes).
edge = max(4, w // 60)
lum = rgb @ np.array([0.299, 0.587, 0.114], dtype=np.float32)
border = np.zeros((h, w), dtype=bool)
border[:edge] = True; border[:, :edge] = True; border[:, -edge:] = True
top_lum = float(np.median(lum[:edge]))
wall_px = border & (lum > top_lum - 30)
wall = np.median(rgb[wall_px], axis=0)
wall_lum = float(np.median(lum[wall_px]))
bg = np.broadcast_to(wall, rgb.shape)
dist = np.sqrt(((rgb - bg) ** 2).sum(axis=2))

# Background candidates: close to the wall colour and bright (skin, hair and a grey sweater are darker).
candidate = (dist < 34) & (lum > wall_lum - 34)

# Flood fill from the border through candidate pixels (iterative 4-neighbour dilation).
bgmask = np.zeros_like(candidate)
bgmask[0, :] = candidate[0, :]; bgmask[-1, :] = candidate[-1, :]
bgmask[:, 0] = candidate[:, 0]; bgmask[:, -1] = candidate[:, -1]
while True:
    grown = bgmask.copy()
    grown[1:] |= bgmask[:-1]; grown[:-1] |= bgmask[1:]
    grown[:, 1:] |= bgmask[:, :-1]; grown[:, :-1] |= bgmask[:, 1:]
    grown &= candidate
    if (grown == bgmask).all():
        break
    bgmask = grown

# Large enclosed pockets that are clearly wall (e.g. the gap between an arm and the torso).
pocket = (dist < 14) & (lum > wall_lum - 12) & ~bgmask
if pocket.any():
    labels = np.zeros((h, w), dtype=np.int32)
    current = 0
    ys, xs = np.nonzero(pocket)
    for y0, x0 in zip(ys, xs):
        if labels[y0, x0]:
            continue
        current += 1
        stack = [(y0, x0)]; labels[y0, x0] = current; members = []
        while stack:
            y, x = stack.pop(); members.append((y, x))
            for ny, nx in ((y - 1, x), (y + 1, x), (y, x - 1), (y, x + 1)):
                if 0 <= ny < h and 0 <= nx < w and pocket[ny, nx] and not labels[ny, nx]:
                    labels[ny, nx] = current; stack.append((ny, nx))
        if len(members) > (h * w) // 400:
            my, mx = zip(*members)
            bgmask[list(my), list(mx)] = True

# Soft alpha: hard mask, closed by one pixel, then feathered.
alpha = Image.fromarray(((~bgmask) * 255).astype(np.uint8))
alpha = alpha.filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.MinFilter(3))   # close pinholes
alpha = alpha.filter(ImageFilter.MinFilter(3))                                     # pull edge in 1px (drops halo)
alpha = alpha.filter(ImageFilter.GaussianBlur(1.1))
a = np.asarray(alpha).astype(np.float32) / 255.0

# Decontaminate edge colours: remove the wall colour that bled into semi-transparent pixels.
safe = np.clip(a, 0.05, 1.0)[..., None]
fg = np.clip((rgb - (1.0 - safe) * bg) / safe, 0, 255)
fg = np.where(a[..., None] > 0.98, rgb, fg)

rgba = np.dstack([fg, a * 255]).astype(np.uint8)
result = Image.fromarray(rgba, 'RGBA')
bbox = result.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox()
if bbox:
    result = result.crop(bbox)

out.parent.mkdir(parents=True, exist_ok=True)
result.save(out, quality=92, method=6) if out.suffix.lower() == '.webp' else result.save(out)
result.save(out.with_suffix('.png'))
print(f'saved {out} and {out.with_suffix(".png")} ({result.width}x{result.height})')
