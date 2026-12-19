import { createError, defineEventHandler, getQuery, getRouterParam } from "h3";

import { isRecolorable, parseColorList, recolorBadgeSvg } from "../../../shared/utils/recolorBadge";
import { fetchAsset } from "../../utils/assets";
import { cachedSvg } from "../../utils/svgResponse";

/**
 * A collection badge with new colours, outlines unchanged:
 *   /r/made-with-java.svg?c=1f2937,e30a17&t=,ffffff
 * c = panel backgrounds, t = panel text/icon colours (comma separated, empty keeps the original).
 */
export default defineEventHandler(async (event) =>
{
    const file = getRouterParam(event, "file") ?? "";
    if (!/^[a-z0-9-]{1,100}\.svg$/.test(file))
    {
        throw createError({ statusCode: 404, statusMessage: "Badge not found" });
    }

    return cachedSvg(event, async () =>
    {
        const response = await fetchAsset(event, `/badges/${file}`);
        if (!response.ok)
        {
            throw createError({ statusCode: 404, statusMessage: "Badge not found" });
        }

        const original = await response.text();
        const query = getQuery(event);
        return isRecolorable(original)
            ? recolorBadgeSvg(original, parseColorList(query.c), parseColorList(query.t))
            : original;
    });
});
