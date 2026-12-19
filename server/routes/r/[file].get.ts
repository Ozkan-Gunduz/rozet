import { createError, defineEventHandler, getQuery, getRequestURL, getRouterParam, setHeader } from "h3";

import { isRecolorable, parseColorList, recolorBadgeSvg } from "../../../shared/utils/recolorBadge";

/**
 * A collection badge with new colours, outlines unchanged:
 *   /r/made-with-java.svg?c=1f2937,e30a17&t=,ffffff
 * c = panel backgrounds, t = panel text/icon colours (comma separated, empty keeps the original).
 */
export default defineEventHandler(async (event) =>
{
    const file = getRouterParam(event, "file") ?? "";
    if (!/^[a-z0-9-]+\.svg$/.test(file))
    {
        throw createError({ statusCode: 404, statusMessage: "Badge not found" });
    }

    // Read the static file: through the Workers assets binding in production, over HTTP in dev
    const assetUrl = new URL(`/badges/${file}`, getRequestURL(event));
    const env = (event.context as { cloudflare?: { env?: { ASSETS?: { fetch : (request : Request) => Promise<Response> } } } }).cloudflare?.env;
    const response = env?.ASSETS ? await env.ASSETS.fetch(new Request(assetUrl)) : await fetch(assetUrl);
    if (!response.ok)
    {
        throw createError({ statusCode: 404, statusMessage: "Badge not found" });
    }

    const original = await response.text();
    const query = getQuery(event);
    const svg = isRecolorable(original)
        ? recolorBadgeSvg(original, parseColorList(query.c), parseColorList(query.t))
        : original;

    setHeader(event, "Content-Type", "image/svg+xml");
    setHeader(event, "Cache-Control", "public, max-age=31536000, immutable");
    return svg;
});
