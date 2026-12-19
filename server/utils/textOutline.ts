import { FONT_OUTLINES, FONT_WEIGHTS } from "../data/fontOutlines";
import type { OutlineFace } from "../data/fontOutlines";

export interface TextOutline {
    /** Advance width of the text plus the letter spacing after every character, like the generator's getBBox(). */
    width : number;
    /** SVG path data of the text, centred horizontally on `centerX` and its capitals on `centerY`. */
    path(centerX : number, centerY : number) : string;
}

function nearestWeight(weight : number) : number
{
    return FONT_WEIGHTS.reduce((best, candidate) =>
        Math.abs(candidate - weight) <= Math.abs(best - weight) ? candidate : best);
}

function face(family : string, weight : number) : OutlineFace | undefined
{
    return FONT_OUTLINES[family]?.[String(nearestWeight(weight))];
}

function num(value : number) : string
{
    return String(Math.round(value * 100) / 100);
}

const ARG_COUNT : Record<string, number> = { M: 2, L: 2, H: 1, V: 1, Q: 4, C: 6, Z: 0 };

/** Scales a glyph (font units, y up, absolute commands) and moves its origin to (ox, oy). */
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

/**
 * Lays out `text` with the bundled Roboto/Montserrat outlines.
 * Returns null when the family is unknown or a character has no glyph,
 * so the caller can fall back to a <text> element.
 */
export function outlineText(
    text : string,
    family : string,
    weight : number,
    fontSize : number,
    letterSpacing : number,
) : TextOutline | null
{
    const font = face(family, weight);
    if (!font)
    {
        return null;
    }
    const chars = Array.from(text);
    const glyphs = chars.map(char => font.glyphs[char]);
    if (glyphs.some(glyph => glyph === undefined))
    {
        return null;
    }
    const scale = fontSize / font.upem;
    const spacing = letterSpacing || 0;
    const advance = glyphs.reduce((sum, glyph) => sum + glyph![0] * scale, 0);
    const inked = advance + spacing * Math.max(chars.length - 1, 0);

    return {
        width: advance + spacing * chars.length,
        path(centerX : number, centerY : number) : string
        {
            const baseline = centerY + font.capHeight * scale / 2;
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
