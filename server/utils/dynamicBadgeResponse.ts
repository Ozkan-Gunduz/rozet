import { getQuery } from "h3";
import type { H3Event } from "h3";

import { encodeLabelSegment, expandShortBadge } from "../../shared/utils/shortBadgeUrl";
import { respondWithBadge } from "./badgeResponse";
import type { BadgeLang, DynamicValue } from "./dynamicBadges";
import type { ExpiringSvg } from "./svgResponse";

/** Seconds a dynamic badge may be cached: real data for 10 minutes, errors for 2. */
const MAX_AGE_OK = 600;
const MAX_AGE_ERROR = 120;

const LABEL_BG = "#1F2937";

export function queryOf(event : H3Event) : Record<string, string>
{
    return Object.fromEntries(Object.entries(getQuery(event))
        .map(([key, value]) => [key, Array.isArray(value) ? String(value[0] ?? "") : String(value ?? "")]));
}

export function langOf(query : Record<string, string>) : BadgeLang
{
    return query.lang === "en" ? "en" : "tr";
}

/** "a,,c" + "x,y" → "a,y,c": the visitor's value per panel where given, ours otherwise. */
function mergePanels(ours : string[], theirs : string | undefined) : string
{
    const given = (theirs ?? "").split(",");
    return ours.map((value, index) => (given[index]?.trim() ? given[index]!.trim() : value)).join(",");
}

/**
 * Draws a dynamic badge as a normal Rozet badge: label on the left (dark,
 * with an icon), the live value on the right in its status colour. The usual
 * short parameters still work: c, t, i, lang, scale... and `label` renames
 * the left panel.
 */
export async function renderDynamicBadge(
    event : H3Event,
    query : Record<string, string>,
    defaultLabel : string,
    icon : string,
    result : DynamicValue,
    extra : Record<string, string> = {},
) : Promise<ExpiringSvg>
{
    const label = query.label?.trim() ? query.label.trim().slice(0, 60) : defaultLabel;
    const path = `/b/${encodeLabelSegment(label)}/${encodeLabelSegment(result.value)}`;

    const { label: _label, c, t, i, ...rest } = query;
    const params = expandShortBadge(path, {
        ...extra,
        ...rest,
        c: mergePanels([LABEL_BG, result.color], c),
        t: mergePanels(["", ""], t),
        i: mergePanels([icon, ""], i),
    });

    let svg = await respondWithBadge(event, params);
    if (result.reason)
    {
        svg = svg.replace("<svg ", `<svg data-source-error="${result.reason}" `);
    }
    return { svg, maxAge: result.ok ? MAX_AGE_OK : MAX_AGE_ERROR };
}

/** The GitHub token from the Worker's secrets (or the environment in dev); optional. */
export function githubToken(event : H3Event) : string | undefined
{
    const env = (event.context as { cloudflare?: { env?: Record<string, unknown> } }).cloudflare?.env;
    const fromEnv = typeof process !== "undefined" ? process.env?.GITHUB_TOKEN : undefined;
    const token = env?.GITHUB_TOKEN ?? fromEnv;
    return typeof token === "string" && token !== "" ? token : undefined;
}
