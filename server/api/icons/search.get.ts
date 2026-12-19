import { defineEventHandler, getQuery, createError, setHeader } from "h3";

import { useIcons } from "../../utils/icons";

const MAX_LIMIT = 60;
const MAX_QUERY = 50;

export default defineEventHandler(async (event) =>
{
    try
    {
        const query = getQuery(event);
        const searchQuery = String(query.q ?? "").slice(0, MAX_QUERY);
        const icons = useIcons(event);

        // the icon set only changes on deploy
        setHeader(event, "Cache-Control", "public, max-age=3600");

        // If no search query, return popular icons
        if (searchQuery.trim().length === 0)
        {
            const popularIcons = await icons.getPopularIcons(30);
            return {
                success: true,
                icons: popularIcons,
                count: popularIcons.length,
            };
        }

        const requested = parseInt(String(query.limit ?? ""), 10);
        const limit = Number.isFinite(requested) ? Math.min(Math.max(requested, 1), MAX_LIMIT) : 50;
        const found = await icons.searchIcons(searchQuery, limit);

        return {
            success: true,
            icons: found,
            count: found.length,
        };
    }
    catch (error)
    {
        console.error("Error searching icons:", error);
        throw createError({
            statusCode: 500,
            statusMessage: "Internal Server Error",
            data: {
                type: "https://tools.ietf.org/html/rfc7231#section-6.6.1",
                title: "Internal Server Error",
                status: 500,
                detail: "Failed to search icons",
            },
        });
    }
});
