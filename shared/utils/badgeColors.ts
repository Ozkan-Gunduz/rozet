/**
 * True when `svg` is a badge that uses every one of `colors`. Some corporate
 * proxies ignore the query string and answer with an older badge; this tells
 * such an answer from the badge that was asked for.
 */
export function badgeHasColors(svg : string, colors : string[]) : boolean
{
    const fills = new Set([...svg.matchAll(/fill="(#[0-9a-f]{3,8})"/gi)].map(match => match[1]!.toLowerCase()));
    return svg.includes("<svg") && colors.every(color => fills.has(color.toLowerCase()));
}
