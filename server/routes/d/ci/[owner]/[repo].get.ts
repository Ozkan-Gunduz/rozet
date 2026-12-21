import { defineEventHandler, getRouterParam } from "h3";

import { githubToken, renderDynamicBadge, langOf, queryOf } from "../../../../utils/dynamicBadgeResponse";
import { githubActionsStatus } from "../../../../utils/dynamicBadges";
import { cachedSvg } from "../../../../utils/svgResponse";

// /d/ci/Ozkan-Gunduz/rozet?workflow=ci.yml&branch=master  →  CI | GEÇİYOR
export default defineEventHandler((event) =>
{
    const owner = getRouterParam(event, "owner") ?? "";
    const repo = (getRouterParam(event, "repo") ?? "").replace(/\.svg$/i, "");
    const query = queryOf(event);

    return cachedSvg(event, async () =>
    {
        const result = await githubActionsStatus(fetch, {
            owner,
            repo,
            workflow: query.workflow || undefined,
            branch: query.branch || undefined,
            token: githubToken(event),
            lang: langOf(query),
        });
        return renderDynamicBadge(event, query, "ci", "githubactions", result);
    });
});
