"""Draws the social card of the site: the image shown when a link to it is posted on Discord, Mastodon, Slack...
(Open Graph og:image, set in .vitepress/config.ts). One card per language, 1200 x 630, committed in public/.

    python3 scripts/social-card.py --tiny5 Tiny5.ttf --inter Inter.ttf

The fonts are those of the site (Google Fonts, google/fonts repository): Tiny5[BLED,JITT,ROND,wdth,wght].ttf and
Inter[opsz,wght].ttf. Needs Pillow. The display, filling the card, is the still image of
Megazillo's sunset loop (home page).
"""
import argparse
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
SIZE = (1200, 630)
BACKGROUND = (11, 11, 13)
AMBER = (245, 184, 61)
AMBER_OFF = (39, 29, 11)
TEXT = (233, 231, 225)
DISPLAY = ROOT / 'public/media/megazillo/home/sunset.png'
TAGLINES = {
    'en': 'LED matrix displays for Home Assistant, built on ESPHome',
    'fr': 'Des afficheurs à matrice de LED pour Home Assistant, sur ESPHome',
}
# The logo: a Z on a 5 x 5 LED matrix (public/logo-dark.svg)
LOGO = ['#####', '...#.', '..#..', '.#...', '#####']


def glow(card: Image.Image, draw_shapes, radius: int) -> None:
    """Draws shapes twice: blurred underneath as their glow, then sharp"""
    layer = Image.new('RGBA', card.size, (0, 0, 0, 0))
    draw_shapes(ImageDraw.Draw(layer))
    card.alpha_composite(layer.filter(ImageFilter.GaussianBlur(radius)))
    card.alpha_composite(layer)


def draw_logo(card: Image.Image, x: int, y: int, pitch: int) -> None:
    lit = [(c, r) for r, row in enumerate(LOGO) for c, ch in enumerate(row) if ch == '#']
    draw = ImageDraw.Draw(card)
    radius = pitch * 0.36
    for r in range(5):
        for c in range(5):
            if (c, r) not in lit:
                cx, cy = x + c * pitch + pitch / 2, y + r * pitch + pitch / 2
                draw.ellipse((cx - radius, cy - radius, cx + radius, cy + radius), fill=AMBER_OFF)

    def shapes(d: ImageDraw.ImageDraw) -> None:
        for c, r in lit:
            cx, cy = x + c * pitch + pitch / 2, y + r * pitch + pitch / 2
            d.ellipse((cx - radius * 1.1, cy - radius * 1.1, cx + radius * 1.1, cy + radius * 1.1), fill=AMBER)
    glow(card, shapes, int(pitch * 0.4))


def card(language: str, tiny5: Path, inter: Path) -> Image.Image:
    # The display fills the card: scaled to its height (whole pixels: each LED stays sharp), centered
    display = Image.open(DISPLAY).convert('RGBA')
    scale = SIZE[1] / display.height
    display = display.resize((round(display.width * scale), SIZE[1]), Image.NEAREST)
    left = (display.width - SIZE[0]) // 2
    image = display.crop((left, 0, left + SIZE[0], SIZE[1]))

    # A dark fade from the middle down, under the title
    fade = Image.new('L', (1, SIZE[1]))
    for y in range(SIZE[1]):
        fade.putpixel((0, y), int(235 * max(0.0, (y - SIZE[1] * 0.35) / (SIZE[1] * 0.65)) ** 0.9))
    shade = Image.new('RGBA', SIZE, BACKGROUND + (0,))
    shade.putalpha(fade.resize(SIZE))
    image.alpha_composite(shade)

    # The logo, the name in the pixel font (a multiple of 8 px keeps its pixels sharp), the tagline
    margin, top, pitch = 64, SIZE[1] - 230, 16
    draw_logo(image, margin, top, pitch)
    title = ImageFont.truetype(str(tiny5), 80)
    glow(image, lambda d: d.text((margin + pitch * 6.5, top - 18), 'ZILLOSCOPE', font=title, fill=AMBER), 6)
    tagline = ImageFont.truetype(str(inter), 32)
    tagline.set_variation_by_axes([32, 450])
    ImageDraw.Draw(image).text((margin, SIZE[1] - 112), TAGLINES[language], font=tagline, fill=TEXT)
    return image.convert('RGB')


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument('--tiny5', type=Path, required=True, help='Tiny5 font file')
    parser.add_argument('--inter', type=Path, required=True, help='Inter font file')
    args = parser.parse_args()
    for language in TAGLINES:
        out = ROOT / f'public/social-card-{language}.png'
        card(language, args.tiny5, args.inter).save(out, optimize=True)
        print(f'{out.relative_to(ROOT)}  {out.stat().st_size // 1024} KiB')


if __name__ == '__main__':
    main()
