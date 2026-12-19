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

export function setSvgHeaders(event : H3Event)
{
    for (const [name, value] of Object.entries(SVG_HEADERS))
    {
        setHeader(event, name, value);
    }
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
export async function cachedSvg(event : H3Event, render : () => Promise<string>) : Promise<string>
{
    const cache = event.method === "GET" ? edgeCache() : undefined;
    const key = getRequestURL(event).toString();

    if (cache)
    {
        const hit = await cache.match(key).catch(() => undefined);
        if (hit)
        {
            setSvgHeaders(event);
            return hit.text();
        }
    }

    const svg = await render();
    setSvgHeaders(event);

    if (cache)
    {
        const stored = cache.put(key, new Response(svg, { headers: SVG_HEADERS })).catch(() => undefined);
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
