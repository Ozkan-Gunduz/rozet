import { defineEventHandler, getRouterParam } from "h3";

import { renderDynamicBadge, langOf, queryOf } from "../../../../utils/dynamicBadgeResponse";
import { mavenCentralVersion } from "../../../../utils/dynamicBadges";
import { cachedSvg } from "../../../../utils/svgResponse";

// /d/maven/org.springframework.boot/spring-boot  →  MAVEN CENTRAL | v3.4.1
export default defineEventHandler((event) =>
{
    const group = getRouterParam(event, "group") ?? "";
    const artifact = (getRouterParam(event, "artifact") ?? "").replace(/\.svg$/i, "");
    const query = queryOf(event);

    return cachedSvg(event, async () =>
    {
        const result = await mavenCentralVersion(fetch, group, artifact, langOf(query));
        // versions keep their own case ("v3.4.1-RC1")
        return renderDynamicBadge(event, query, "maven central", "apachemaven", result, { secondaryTextTransform: "none" });
    });
});
