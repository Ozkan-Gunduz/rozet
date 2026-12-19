/**
 * Lays out text with glyph outlines (font units, y up, absolute M/L/H/V/Q/C/Z
 * commands), so badges look the same without web fonts. Used by the badge
 * server (server/utils/textOutline.ts) and the home page counters.
 */

export interface OutlineFace
{
    upem : number;
    capHeight : number;
    glyphs : Record<string, [advance : number, path : string]>;
}

export interface TextOutline
{
    /** Advance width of the text plus the letter spacing after every character, like getBBox() of a <text>. */
    width : number;
    /** SVG path data of the text, centred horizontally on `centerX` and its capitals on `centerY`. */
    path(centerX : number, centerY : number) : string;
}

function num(value : number) : string
{
    return String(Math.round(value * 100) / 100);
}

const ARG_COUNT : Record<string, number> = { M: 2, L: 2, H: 1, V: 1, Q: 4, C: 6, Z: 0 };

/** Scales a glyph and moves its origin to (ox, oy). */
function placeGlyph(d : string, scale : number, ox : number, oy : number) : string
{
    const out : string[] = [];
    let command = "";
    let index = 0;
    for (const token of d.match(/[MLHVQCZ]|-?\d+(?:\.\d+)?/g) ?? [])
    {
        if (token in ARG_COUNT)
        {
            command = token;
            index = 0;
            out.push(token);
            continue;
        }
        const value = Number(token);
        let isX = index % 2 === 0;
        if (command === "H") isX = true;
        else if (command === "V") isX = false;
        out.push(num(isX ? ox + value * scale : oy - value * scale));
        index = (index + 1) % (ARG_COUNT[command] || 1);
    }
    return out.join(" ").replace(/ ?([MLHVQCZ]) ?/g, "$1");
}

/** Null when a character has no glyph in `face`. */
export function layoutText(face : OutlineFace, text : string, fontSize : number, letterSpacing : number) : TextOutline | null
{
    const chars = Array.from(text);
    const glyphs = chars.map(char => face.glyphs[char]);
    if (glyphs.some(glyph => glyph === undefined))
    {
        return null;
    }
    const scale = fontSize / face.upem;
    const spacing = letterSpacing || 0;
    const advance = glyphs.reduce((sum, glyph) => sum + glyph![0] * scale, 0);
    const inked = advance + spacing * Math.max(chars.length - 1, 0);

    return {
        width: advance + spacing * chars.length,
        path(centerX : number, centerY : number) : string
        {
            const baseline = centerY + face.capHeight * scale / 2;
            let cursor = centerX - inked / 2;
            let d = "";
            for (const glyph of glyphs)
            {
                if (glyph![1])
                {
                    d += placeGlyph(glyph![1], scale, cursor, baseline);
                }
                cursor += glyph![0] * scale + spacing;
            }
            return d;
        },
    };
}
