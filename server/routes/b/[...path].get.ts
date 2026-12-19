import { defineEventHandler, getQuery } from "h3";

import { expandShortBadge } from "../../../shared/utils/shortBadgeUrl";
import { respondWithBadge } from "../../utils/badgeResponse";
import { cachedSvg } from "../../utils/svgResponse";

// Short form: /b/çay_ile/derlendi?c=e30a17,1f2937
export default defineEventHandler((event) =>
{
    // Use the raw path so an encoded "/" (%2F) inside a label stays in its segment
    const rawPath = event.path.split("?")[0] ?? "";
    const query = Object.fromEntries(
        Object.entries(getQuery(event)).map(([key, value]) => [key, Array.isArray(value) ? String(value[0]) : String(value)]),
    );
    return cachedSvg(event, () => respondWithBadge(event, expandShortBadge(rawPath, query)));
});
