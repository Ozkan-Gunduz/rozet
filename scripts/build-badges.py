#!/usr/bin/env python3
"""Builds Rozet's static badges in public/badges/ from data/tr-badges.json and data/made-with.json.

Text is converted to outlines (SVG paths), like the original For the Badge
collection, so the badges look the same everywhere without web fonts.

Needs Python 3 with fontTools (pip install fonttools) and the Roboto and
Montserrat variable fonts from Google Fonts:

    python3 scripts/build-badges.py --roboto path/to/Roboto[wdth,wght].ttf \
        --montserrat path/to/Montserrat[wght].ttf

Icons:
  "icon": "ataturk-imza"        a file from data/icons/ (scaled to the badge)
  "iconSlug": "springboot"      a Simple Icons icon (needs `npm install`,
                                or --simple-icons path/to/icons)
  "iconPanel": 1                which panel gets the icon (default 0)
  "iconColors": "original"      draw a data/icons logo in its own colours
                                (all its paths) instead of the text colour;
                                recolouring the badge leaves it as it is

"textColors": [...] sets the text and icon colour of each panel (default white).

Every rect and path carries data-panel="N", which the /r/ recolour route uses.

Labels are written in lower case in the JSON file and upper-cased with
Turkish rules (i → İ, ı → I). Give a badge "display": [...] to set the exact
text of each panel instead.
"""
import argparse
import json
import os
import re
from xml.sax.saxutils import escape

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
HEIGHT = 35
FONT_SIZE = 12
LETTER_SPACING = 2
PADDING = 14

ICON_HEIGHT = 25        # data/icons files (wide signature)
SIMPLE_ICON_SIZE = 16   # Simple Icons (24x24 view box)
LOGO_HEIGHT = 22        # data/icons logos drawn in their own colours
ICON_GAP = 8
DATA_FILES = ["tr-badges.json", "made-with.json"]

# panel font: (family, weight) — same defaults as the badge generator
PANEL_FONTS = [("roboto", 600), ("montserrat", 900), ("roboto", 500)]


def turkish_upper(text):
    return text.replace("i", "İ").replace("ı", "I").upper()


class Face:
    def __init__(self, path, weight):
        font = TTFont(path)
        axes = {axis.axisTag for axis in font["fvar"].axes} if "fvar" in font else set()
        location = {"wght": weight}
        if "wdth" in axes:
            location["wdth"] = 100
        if axes:
            font = instancer.instantiateVariableFont(font, location)
        self.font = font
        self.glyphs = font.getGlyphSet()
        self.cmap = font.getBestCmap()
        self.upem = font["head"].unitsPerEm
        self.cap_height = getattr(font["OS/2"], "sCapHeight", 0) or int(self.upem * 0.7)

    def glyph_name(self, char):
        name = self.cmap.get(ord(char))
        if name is None:
            raise SystemExit(f"Font has no glyph for {char!r}")
        return name

    def measure(self, text):
        scale = FONT_SIZE / self.upem
        advance = sum(self.glyphs[self.glyph_name(c)].width * scale for c in text)
        return advance + LETTER_SPACING * max(len(text) - 1, 0)

    def outline(self, text, x, baseline):
        scale = FONT_SIZE / self.upem
        pen = SVGPathPen(self.glyphs, ntos=lambda n: f"{n:.2f}".rstrip("0").rstrip("."))
        cursor = x
        for char in text:
            name = self.glyph_name(char)
            glyph = self.glyphs[name]
            # font units are y-up; SVG is y-down
            glyph.draw(TransformPen(pen, (scale, 0, 0, -scale, cursor, baseline)))
            cursor += glyph.width * scale + LETTER_SPACING
        return pen.getCommands()


def load_icon(name):
    """Reads data/icons/<name>.svg: its path data and the bounding box of its points."""
    with open(os.path.join(ROOT, "data", "icons", f"{name}.svg"), encoding="utf-8") as handle:
        svg = handle.read()
    d = re.search(r'\sd="([^"]+)"', svg).group(1)
    # the icon files use absolute commands only, so the points bound the shape
    numbers = [float(n) for n in re.findall(r"-?\d+(?:\.\d+)?", d)]
    xs, ys = numbers[0::2], numbers[1::2]
    return d, (min(xs), min(ys), max(xs), max(ys))


def load_logo(name):
    """Reads every path of data/icons/<name>.svg with its fill, and their bounding box."""
    with open(os.path.join(ROOT, "data", "icons", f"{name}.svg"), encoding="utf-8") as handle:
        svg = handle.read()
    shapes = []
    for attrs in re.findall(r"<path\s([^>]*)/?>", svg):
        d = re.search(r'\bd="([^"]+)"', attrs).group(1)
        fill = re.search(r'\bfill="(#[0-9A-Fa-f]{3,8})"', attrs)
        rule = re.search(r'\bfill-rule="(\w+)"', attrs)
        shapes.append((d, fill.group(1) if fill else "#000000", rule.group(1) if rule else "nonzero"))
    numbers = [float(n) for d, _, _ in shapes for n in re.findall(r"-?\d+(?:\.\d+)?", d)]
    xs, ys = numbers[0::2], numbers[1::2]
    return shapes, (min(xs), min(ys), max(xs), max(ys))


def load_simple_icon(slug, icons_dir):
    """A Simple Icons icon: its path data and its 24x24 view box."""
    with open(os.path.join(icons_dir, f"{slug}.svg"), encoding="utf-8") as handle:
        svg = handle.read()
    return re.search(r'\sd="([^"]+)"', svg).group(1), (0.0, 0.0, 24.0, 24.0)


def fmt(value):
    return f"{value:.3f}".rstrip("0").rstrip(".")


def build_badge(badge, faces, icons_dir):
    texts = badge.get("display") or [turkish_upper(label) for label in badge["labels"]]
    text_colors = badge.get("textColors") or [badge.get("textColor", "#FFFFFF")] * len(texts)
    icon_panel = badge.get("iconPanel", 0)
    parts = []
    x = 0.0
    for index, text in enumerate(texts):
        face = faces[PANEL_FONTS[index]]
        text_color = text_colors[index]
        icon_width = 0.0
        icon_svg = ""
        if index == icon_panel and (badge.get("icon") or badge.get("iconSlug")):
            original_colors = badge.get("iconColors") == "original"
            if badge.get("icon") and original_colors:
                shapes, (x0, y0, x1, y1) = load_logo(badge["icon"])
                height = LOGO_HEIGHT
            elif badge.get("icon"):
                d, (x0, y0, x1, y1) = load_icon(badge["icon"])
                height = ICON_HEIGHT
            else:
                d, (x0, y0, x1, y1) = load_simple_icon(badge["iconSlug"], icons_dir)
                height = SIMPLE_ICON_SIZE
            scale = height / (y1 - y0)
            icon_width = (x1 - x0) * scale + ICON_GAP
            tx = x + PADDING - x0 * scale
            ty = (HEIGHT - height) / 2 - y0 * scale
            transform = f"translate({fmt(tx)} {fmt(ty)}) scale({scale:.5f})"
            if badge.get("icon") and original_colors:
                # no data-panel: /r/ recolouring must not paint over the logo
                icon_svg = f'  <g transform="{transform}">' + "".join(
                    f'<path fill="{fill}" fill-rule="{rule}" d="{d}"/>' for d, fill, rule in shapes) + "</g>"
            else:
                icon_svg = (f'  <path data-panel="{index}" fill="{text_color}" '
                            f'transform="{transform}" d="{d}"/>')
        width = icon_width + face.measure(text) + PADDING * 2
        baseline = HEIGHT / 2 + face.cap_height * FONT_SIZE / face.upem / 2
        color = badge["colors"][index]
        parts.append(f'  <rect data-panel="{index}" x="{fmt(x)}" width="{fmt(width)}" height="{HEIGHT}" fill="{color}"/>')
        if icon_svg:
            parts.append(icon_svg)
        path = face.outline(text, x + PADDING + icon_width, baseline)
        parts.append(f'  <path data-panel="{index}" fill="{text_color}" d="{path}"/>')
        x += width

    title = escape(badge["name"])
    lang = badge.get("lang", "tr")
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{fmt(x)}" height="{HEIGHT}" '
        f'viewBox="0 0 {fmt(x)} {HEIGHT}" role="img" aria-label="{title}" data-lang="{lang}" data-rozet="1">\n'
        f"  <title>{title}</title>\n" + "\n".join(parts) + "\n</svg>\n"
    )


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("--roboto", required=True)
    parser.add_argument("--montserrat", required=True)
    parser.add_argument("--simple-icons", default=os.path.join(ROOT, "node_modules", "simple-icons", "icons"),
                        help="folder with Simple Icons SVG files (default: node_modules/simple-icons/icons)")
    args = parser.parse_args()

    paths = {"roboto": args.roboto, "montserrat": args.montserrat}
    faces = {(family, weight): Face(paths[family], weight) for family, weight in set(PANEL_FONTS)}

    badges = []
    for name in DATA_FILES:
        with open(os.path.join(ROOT, "data", name), encoding="utf-8") as handle:
            badges.extend(json.load(handle))

    out_dir = os.path.join(ROOT, "public", "badges")
    for badge in badges:
        svg = build_badge(badge, faces, args.simple_icons)
        with open(os.path.join(out_dir, f"{badge['file']}.svg"), "w", encoding="utf-8") as handle:
            handle.write(svg)
    print(f"wrote {len(badges)} badges to public/badges/")


if __name__ == "__main__":
    main()
