import type { H3Event } from "h3";

import type { IconData } from "~/shared/types/icon";
import { fetchAsset } from "./assets";

/**
 * Simple Icons, read from the static files that scripts/generate-icon-assets.ts
 * writes to public/icons/ (the icon set is far too large to bundle into the worker).
 */

type IndexEntry = [slug : string, title : string, hex : string];

/** Reads a JSON file from public/icons/, or null when it does not exist. */
export type IconLoader = (file : string) => Promise<unknown | null>;

const SLUG = /^[a-z0-9_-]{1,64}$/;
const CACHE_LIMIT = 300;

const POPULAR_SLUGS = [
    "react", "vuedotjs", "angular", "svelte",
    "typescript", "javascript", "python", "openjdk", "rust", "go",
    "nodedotjs", "npm", "yarn", "pnpm",
    "github", "gitlab", "bitbucket",
    "docker", "kubernetes",
    "springboot", "googlecloud", "cloudflare",
    "webpack", "vite", "rollup",
    "jest", "vitest", "cypress",
    "eslint", "prettier",
    "mongodb", "postgresql", "redis",
];

export function createIconStore(load : IconLoader)
{
    let index : Promise<IndexEntry[]> | null = null;
    const icons = new Map<string, Promise<IconData | null>>();

    function loadIndex() : Promise<IndexEntry[]>
    {
        index ??= load("index.json").then(data => (Array.isArray(data) ? data as IndexEntry[] : []));
        // a failed load is retried on the next request
        index.then(entries => entries.length === 0 && (index = null), () => (index = null));
        return index;
    }

    async function getIcon(slug : string) : Promise<IconData | null>
    {
        const key = (slug ?? "").trim().toLowerCase();
        if (!SLUG.test(key))
        {
            return null;
        }
        let icon = icons.get(key);
        if (!icon)
        {
            icon = load(`${key}.json`).then(data =>
            {
                const value = data as IconData | null;
                return value && typeof value.path === "string" ? value : null;
            }).catch(() => null);
            if (icons.size >= CACHE_LIMIT)
            {
                icons.delete(icons.keys().next().value!);
            }
            icons.set(key, icon);
        }
        return icon;
    }

    async function searchIcons(query : string, limit = 50) : Promise<IconData[]>
    {
        const needle = (query ?? "").toLowerCase().trim();
        if (needle === "")
        {
            return [];
        }
        const matches = (await loadIndex())
            .filter(([slug, title]) => slug.includes(needle) || title.toLowerCase().includes(needle))
            // exact and prefix matches first
            .sort((a, b) => rank(a, needle) - rank(b, needle))
            .slice(0, limit);
        const found = await Promise.all(matches.map(([slug]) => getIcon(slug)));
        return found.filter((icon) : icon is IconData => icon !== null);
    }

    async function getPopularIcons(count = 20) : Promise<IconData[]>
    {
        const found = await Promise.all(POPULAR_SLUGS.slice(0, count).map(slug => getIcon(slug)));
        return found.filter((icon) : icon is IconData => icon !== null);
    }

    return { getIcon, searchIcons, getPopularIcons };
}

function rank([slug, title] : IndexEntry, needle : string) : number
{
    const name = title.toLowerCase();
    if (slug === needle || name === needle) return 0;
    if (slug.startsWith(needle) || name.startsWith(needle)) return 1;
    return 2;
}

// One store per worker isolate; the loader is bound to the request that needs it.
let currentEvent : H3Event | null = null;
const store = createIconStore(async (file) =>
{
    if (!currentEvent)
    {
        return null;
    }
    const response = await fetchAsset(currentEvent, `/icons/${file}`);
    return response.ok ? response.json() : null;
});

/** The icon store, reading files through this request's assets binding. */
export function useIcons(event : H3Event)
{
    currentEvent = event;
    return store;
}

/**
 * Generate SVG element for icon to be embedded in badge
 * @param iconPath - SVG path data from Simple Icons
 * @param x - X position
 * @param y - Y position (centered vertically)
 * @param size - Icon size (default 16)
 * @param color - Icon fill color (default white)
 * @returns SVG group element as string
 */
export function generateIconSVG(
    iconPath : string,
    x : number,
    y : number,
    size : number = 16,
    color : string = "#FFFFFF"
) : string
{
    // Simple Icons use a 24x24 viewBox, we scale to desired size
    const scale = size / 24;
    const translateY = y - (size / 2); // Center vertically in the 35px height badge

    return `<g transform="translate(${x}, ${translateY}) scale(${scale})">
        <path d="${iconPath}" fill="${color}" />
    </g>`;
}
