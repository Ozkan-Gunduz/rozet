import { getRequestURL, setHeader } from "h3";
import type { H3Event } from "h3";

/**
 * Headers for every badge SVG. The CSP keeps a badge opened directly in the
 * browser (not as an <img>) from running scripts or loading anything.
 */
const SVG_HEADERS : Record<string, string> = {
    "Content-Type": "image/svg+xml; charset=utf-8",
    "Cache-Control": "public, max-age=31536000, immutable",
    "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; img-src data:",
    "X-Content-Type-Options": "nosniff",
};

function headersFor(maxAge ?: number) : Record<string, string>
{
    return maxAge === undefined
        ? SVG_HEADERS
        : { ...SVG_HEADERS, "Cache-Control": `public, max-age=${maxAge}` };
}

/** Badge headers; `maxAge` (seconds) for badges whose content changes, otherwise cached for a year. */
export function setSvgHeaders(event : H3Event, maxAge ?: number)
{
    for (const [name, value] of Object.entries(headersFor(maxAge)))
    {
        setHeader(event, name, value);
    }
}

/** A rendered badge that may only be cached for `maxAge` seconds (dynamic badges). */
export interface ExpiringSvg
{
    svg : string;
    maxAge : number;
}

interface EdgeCache
{
    match(key : string) : Promise<Response | undefined>;
    put(key : string, response : Response) : Promise<void>;
}

function edgeCache() : EdgeCache | undefined
{
    return (globalThis as { caches?: { default?: EdgeCache } }).caches?.default;
}

/**
 * Serves a badge from Cloudflare's edge cache when it has been rendered before
 * in this data centre, otherwise renders it and stores it. A badge URL always
 * gives the same SVG, so the worker renders each badge once per location
 * instead of on every README view.
 */
export async function cachedSvg(event : H3Event, render : () => Promise<string | ExpiringSvg>) : Promise<string>
{
    const cache = event.method === "GET" ? edgeCache() : undefined;
    const key = getRequestURL(event).toString();

    if (cache)
    {
        const hit = await cache.match(key).catch(() => undefined);
        if (hit)
        {
            for (const [name, value] of Object.entries(headersFor()))
            {
                setHeader(event, name, name === "Cache-Control" ? (hit.headers.get(name) ?? value) : value);
            }
            return hit.text();
        }
    }

    const rendered = await render();
    const { svg, maxAge } = typeof rendered === "string" ? { svg: rendered, maxAge: undefined } : rendered;
    setSvgHeaders(event, maxAge);

    if (cache)
    {
        const stored = cache.put(key, new Response(svg, { headers: headersFor(maxAge) })).catch(() => undefined);
        const waitUntil = (event as { waitUntil?: (promise : Promise<unknown>) => void }).waitUntil;
        if (waitUntil)
        {
            waitUntil.call(event, stored);
        }
        else
        {
            await stored;
        }
    }
    return svg;
}
