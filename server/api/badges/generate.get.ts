import { defineEventHandler, getQuery } from "h3";

import { respondWithBadge } from "../../utils/badgeResponse";
import { cachedSvg } from "../../utils/svgResponse";

// Long form: /api/badges/generate?primaryLabel=...&secondaryLabel=...
export default defineEventHandler(event => cachedSvg(event, () => respondWithBadge(event, getQuery(event))));
