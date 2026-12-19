import { layoutText } from "../../shared/utils/glyphLayout";
import type { TextOutline } from "../../shared/utils/glyphLayout";
import { FONT_OUTLINES, FONT_WEIGHTS } from "../data/fontOutlines";

export type { TextOutline };

function nearestWeight(weight : number) : number
{
    return FONT_WEIGHTS.reduce((best, candidate) =>
        Math.abs(candidate - weight) <= Math.abs(best - weight) ? candidate : best);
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
    const face = FONT_OUTLINES[family]?.[String(nearestWeight(weight))];
    return face ? layoutText(face, text, fontSize, letterSpacing) : null;
}
