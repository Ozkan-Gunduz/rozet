/**
 * Short badge URLs.
 *
 *   /b/çay_ile/derlendi                       → 2 panels
 *   /b/mesai/dışında/yazıldı?c=e30a17,1f2937   → 3 panels, custom colours
 *
 * Path segments are the panel labels: "_" is a space, "__" is a literal "_".
 * Short query aliases (comma separated, one value per panel, empty = default):
 *   c = background colours   t = text colours   i = icon slugs
 * Colours may be written without "#". Every long parameter of
 * /api/badges/generate still works and wins over its short alias.
 */
import { BADGE_DEFAULTS, normaliseColor } from "./badgeDefaults";

export const SHORT_BADGE_PREFIX = "/b/";

const PANELS = ["primary", "secondary", "tertiary"] as const;
const LABEL_KEYS = ["primaryLabel", "secondaryLabel", "tertiaryLabel"];
const ALIASES : Record<string, string> = { c: "BGColor", t: "TextColor", i: "Icon" };

type Params = Record<string, string>;

export function encodeLabelSegment(label : string) : string
{
    return encodeURIComponent(label.replace(/_/g, "__").replace(/ /g, "_"));
}

export function decodeLabelSegment(segment : string) : string
{
    let decoded = segment;
    try
    {
        decoded = decodeURIComponent(segment);
    }
    catch
    {
        // malformed escape: use the raw text
    }
    // "__" → "_", single "_" → space
    return decoded.replace(/__|_/g, match => (match === "__" ? "_" : " "));
}

/** Expands a short badge path (+ its query) into /api/badges/generate parameters. */
export function expandShortBadge(path : string, query : Params) : Params
{
    const rest = path.startsWith(SHORT_BADGE_PREFIX) ? path.slice(SHORT_BADGE_PREFIX.length) : path;
    const segments = rest.split("/").filter(segment => segment !== "");
    if (segments.length > 0)
    {
        segments[segments.length - 1] = segments[segments.length - 1]!.replace(/\.svg$/i, "");
    }

    const params : Params = {};
    const labels = segments.slice(0, 3).map(decodeLabelSegment);
    labels.forEach((label, index) =>
    {
        params[LABEL_KEYS[index]!] = label;
    });
    params.panels = labels.length >= 3 ? "3" : "2";

    for (const [alias, suffix] of Object.entries(ALIASES))
    {
        const raw = query[alias];
        if (!raw)
        {
            continue;
        }
        raw.split(",").forEach((value, index) =>
        {
            const panel = PANELS[index];
            const trimmed = value.trim();
            if (!panel || trimmed === "")
            {
                return;
            }
            params[`${panel}${suffix}`] = suffix === "Icon" ? trimmed : normaliseColor(trimmed);
        });
    }

    // Long parameters pass through and take precedence over short aliases
    for (const [key, value] of Object.entries(query))
    {
        if (key in ALIASES || LABEL_KEYS.includes(key))
        {
            continue;
        }
        params[key] = value;
    }

    return params;
}

function isDefault(key : string, value : string, params : Params) : boolean
{
    if (key === "lang")
    {
        return value === "tr";
    }
    // An icon colour equal to its panel's text colour is what the server uses anyway
    const iconColor = key.match(/^(primary|secondary|tertiary)IconColor$/);
    if (iconColor)
    {
        const textKey = `${iconColor[1]}TextColor`;
        const textColor = params[textKey] ?? String(BADGE_DEFAULTS[textKey as keyof typeof BADGE_DEFAULTS]);
        return value.toLowerCase() === textColor.toLowerCase();
    }
    if (!(key in BADGE_DEFAULTS))
    {
        return false;
    }
    const fallback = BADGE_DEFAULTS[key as keyof typeof BADGE_DEFAULTS];
    if (typeof fallback === "number")
    {
        return Number(value) === fallback;
    }
    return value.toLowerCase() === String(fallback).toLowerCase();
}

/**
 * Builds the shortest URL path for a set of /api/badges/generate parameters.
 * Returns null when the labels cannot be written as path segments (a "/" in a
 * label, or an empty label); callers then use the long URL.
 */
export function buildShortBadgePath(input : Params) : string | null
{
    const panels = input.panels === "3" ? 3 : 2;
    const labels = LABEL_KEYS.slice(0, panels).map(key => input[key] ?? "");
    if (labels.some(label => label.trim() === "" || label.includes("/")))
    {
        return null;
    }

    const remaining : Params = {};
    for (const [key, value] of Object.entries(input))
    {
        if (key === "panels" || LABEL_KEYS.includes(key) || value === "")
        {
            continue;
        }
        // tertiary settings only matter for 3-panel badges
        if (panels === 2 && key.startsWith("tertiary"))
        {
            continue;
        }
        if (!isDefault(key, value, input))
        {
            remaining[key] = value;
        }
    }

    const query = new URLSearchParams();
    for (const [alias, suffix] of Object.entries(ALIASES))
    {
        const values = PANELS.slice(0, panels).map((panel) =>
        {
            const key = `${panel}${suffix}`;
            const value = remaining[key];
            delete remaining[key];
            return value === undefined ? "" : value.replace(/^#/, "");
        });
        if (values.some(value => value !== ""))
        {
            query.set(alias, values.join(",").replace(/,+$/, ""));
        }
    }
    for (const [key, value] of Object.entries(remaining))
    {
        query.set(key, value);
    }

    const path = SHORT_BADGE_PREFIX + labels.map(encodeLabelSegment).join("/");
    // keep commas readable in the query string
    const search = query.toString().replace(/%2C/gi, ",");
    return search ? `${path}?${search}` : path;
}
