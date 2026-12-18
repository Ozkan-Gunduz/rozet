/**
 * Text helpers shared by the badge API (server) and the generator page (client).
 *
 * Turkish needs locale-aware case mapping: "i" ↔ "İ" and "ı" ↔ "I".
 * The plain String#toUpperCase() turns "çay ile" into "ÇAY ILE" instead of
 * "ÇAY İLE", so every case transform goes through these helpers.
 */

export type BadgeLang = "tr" | "en";

export const DEFAULT_BADGE_LANG : BadgeLang = "tr";

/** Normalises a user-supplied language value; anything unknown falls back to Turkish. */
export function parseBadgeLang(value : unknown) : BadgeLang
{
    return value === "en" ? "en" : DEFAULT_BADGE_LANG;
}

/** Applies a CSS-like text-transform using the badge language's case rules. */
export function transformBadgeText(text : string, transform ?: string, lang : BadgeLang = DEFAULT_BADGE_LANG) : string
{
    switch (transform || "uppercase")
    {
        case "uppercase":
            return text.toLocaleUpperCase(lang);
        case "lowercase":
            return text.toLocaleLowerCase(lang);
        case "capitalize":
        {
            const chars = Array.from(text);
            if (chars.length === 0)
            {
                return text;
            }
            return chars[0]!.toLocaleUpperCase(lang) + chars.slice(1).join("").toLocaleLowerCase(lang);
        }
        default:
            return text;
    }
}

/** Escapes text for use inside SVG/XML element content or attribute values. */
export function escapeXml(value : string) : string
{
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&apos;");
}

// Narrow glyphs, including Turkish dotted capital İ and dotless ı.
const NARROW_CHARS = /[Iil1!|İı]/u;
const WIDE_CHARS = /[WMwm]/u;
const UPPERCASE = /\p{Lu}/u;
const LOWERCASE = /\p{Ll}/u;

/**
 * Relative width of one character, as a multiple of the font's average glyph width.
 * Unicode letter classes make Turkish letters (ç, ğ, ö, ş, ü, Ç, Ö, Ş, Ü …)
 * size like their Latin counterparts instead of falling through to the default.
 */
export function charWidthFactor(char : string) : number
{
    if (char === " ")
    {
        return 0.5;
    }
    if (NARROW_CHARS.test(char))
    {
        return 0.5;
    }
    if (WIDE_CHARS.test(char))
    {
        return 1.3;
    }
    if (UPPERCASE.test(char))
    {
        return 1.0;
    }
    if (LOWERCASE.test(char))
    {
        return 0.85;
    }
    return 1.0;
}
