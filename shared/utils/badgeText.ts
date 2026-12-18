/**
 * Text helpers shared by the badge API (server) and the generator page (client).
 *
 * Turkish needs locale-aware case mapping: "i" ↔ "İ" and "ı" ↔ "I".
 * The plain String#toUpperCase() turns "çay ile" into "ÇAY ILE" instead of
 * "ÇAY İLE", so every case transform goes through these helpers.
 */

import { TECH_TERMS } from "../data/techTerms.generated";

export type BadgeLang = "tr" | "en";

export const DEFAULT_BADGE_LANG : BadgeLang = "tr";

/** Normalises a user-supplied language value; anything unknown falls back to Turkish. */
export function parseBadgeLang(value : unknown) : BadgeLang
{
    return value === "en" ? "en" : DEFAULT_BADGE_LANG;
}

// Common English and developer words that contain an "i" and are not Turkish words.
// Brand names come from the generated Simple Icons list instead.
const ENGLISH_WORDS = new Set([
    "admin", "ai", "api", "apis", "built", "build", "builds", "ci", "cli", "client", "commit", "commits",
    "digital", "edition", "file", "files", "i", "id", "ide", "if", "in", "inside", "into", "ios", "ipad",
    "iphone", "is", "it", "its", "license", "licensed", "linter", "mit", "mobile", "pipeline", "pipelines",
    "script", "scripts", "side", "studio", "this", "ui", "visual", "web3", "with",
]);

// Letters that only exist in Turkish: a word with one of them always uses Turkish rules.
const TURKISH_LETTERS = /[çğıöşüÇĞİÖŞÜ]/u;
// Letters that do not exist in Turkish: a word with one of them is never Turkish.
const NON_TURKISH_LETTERS = /[qwxQWX]/u;

const TECH_PHRASES = new Set(TECH_TERMS);
const MAX_PHRASE_WORDS = 4;

function matchKey(word : string) : string
{
    return word
        .toLowerCase()
        .replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}+#]+$/gu, "");
}

function isEnglishWord(key : string) : boolean
{
    return ENGLISH_WORDS.has(key) || TECH_PHRASES.has(key) || (key.length > 4 && key.endsWith("ing"));
}

// "ci/cd", "node.js-cli": every part that would change under Turkish casing is English
function isEnglishCompound(key : string) : boolean
{
    const parts = key.split(/[/\-]/).filter(part => part.includes("i"));
    return key.length > 0 && /[/\-]/.test(key) && parts.length > 0 && parts.every(isEnglishWord);
}

/**
 * Decides, word by word, whether a label written in a Turkish badge should
 * use English casing. "Spring Boot ile yazıldı" → SPRING BOOT İLE YAZILDI.
 */
function wordLocales(words : string[], lang : BadgeLang) : BadgeLang[]
{
    const locales : BadgeLang[] = words.map(() => lang);
    if (lang !== "tr")
    {
        return locales;
    }

    const keys = words.map(matchKey);
    const english = words.map(() => false);

    // Multi-word brand names first ("spring boot", "intellij idea").
    for (let start = 0; start < words.length; start++)
    {
        for (let size = Math.min(MAX_PHRASE_WORDS, words.length - start); size >= 1; size--)
        {
            const slice = words.slice(start, start + size);
            if (slice.some(word => TURKISH_LETTERS.test(word)))
            {
                continue;
            }
            if (TECH_PHRASES.has(keys.slice(start, start + size).join(" ")))
            {
                for (let k = start; k < start + size; k++)
                {
                    english[k] = true;
                }
                start += size - 1;
                break;
            }
        }
    }

    for (let k = 0; k < words.length; k++)
    {
        const word = words[k]!;
        if (TURKISH_LETTERS.test(word))
        {
            continue;
        }
        if (english[k]
            || NON_TURKISH_LETTERS.test(word)
            || isEnglishWord(keys[k]!)
            || isEnglishCompound(keys[k]!))
        {
            locales[k] = "en";
        }
    }

    return locales;
}

/**
 * Applies a CSS-like text-transform using the badge language's case rules.
 * In Turkish mode, brand and tech names ("Spring Boot", "GitHub", "API")
 * keep English casing so they don't become "SPRİNG BOOT".
 */
export function transformBadgeText(text : string, transform ?: string, lang : BadgeLang = DEFAULT_BADGE_LANG) : string
{
    const mode = transform || "uppercase";
    if (mode !== "uppercase" && mode !== "lowercase" && mode !== "capitalize")
    {
        return text;
    }

    // Keep whitespace tokens so spacing survives unchanged.
    const tokens = text.split(/(\s+)/);
    const words = tokens.filter((_, index) => index % 2 === 0);
    const locales = wordLocales(words, lang);

    let wordIndex = 0;
    let firstLetterDone = false;

    return tokens.map((token, index) =>
    {
        if (index % 2 === 1)
        {
            return token;
        }

        const locale = locales[wordIndex++]!;
        if (mode === "uppercase")
        {
            return token.toLocaleUpperCase(locale);
        }
        if (mode === "lowercase")
        {
            return token.toLocaleLowerCase(locale);
        }

        // capitalize: first letter of the whole label upper, the rest lower
        const lower = token.toLocaleLowerCase(locale);
        if (firstLetterDone || lower.length === 0)
        {
            return lower;
        }
        firstLetterDone = true;
        const chars = Array.from(token);
        return chars[0]!.toLocaleUpperCase(locale) + chars.slice(1).join("").toLocaleLowerCase(locale);
    }).join("");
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
