/**
 * Recolours one of Rozet's static badges (those built by scripts/build-badges.py).
 * Their rects and paths carry data-panel="N", so colours can be swapped per panel:
 *   bg[N]   → background of panel N
 *   text[N] → text and icon colour of panel N
 * Empty entries keep the original colour. Only hex colours are accepted.
 */
const HEX = /^#?([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;

export function parseColorList(value : unknown) : (string | null)[]
{
    if (typeof value !== "string" || value === "")
    {
        return [];
    }
    return value.split(",").slice(0, 3).map((item) =>
    {
        const match = item.trim().match(HEX);
        return match ? `#${match[1]}` : null;
    });
}

export function isRecolorable(svg : string) : boolean
{
    return svg.includes('data-rozet="1"');
}

export function recolorBadgeSvg(svg : string, bg : (string | null)[], text : (string | null)[]) : string
{
    return svg.replace(/<(rect|path) data-panel="(\d)"([^>]*?) fill="[^"]*"/g, (match, tag : string, panel : string, rest : string) =>
    {
        const colors = tag === "rect" ? bg : text;
        const color = colors[Number(panel)];
        return color ? `<${tag} data-panel="${panel}"${rest} fill="${color}"` : match;
    });
}
