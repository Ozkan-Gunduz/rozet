import { describe, it, expect } from "vitest";
import { createIconStore, generateIconSVG } from "../../../server/utils/icons";

// Stand-in for public/icons/ (scripts/generate-icon-assets.ts)
const FILES : Record<string, unknown> = {
    "index.json": [
        ["github", "GitHub", "181717"],
        ["preact", "Preact", "673AB8"],
        ["python", "Python", "3776AB"],
        ["react", "React", "61DAFB"],
    ],
    "github.json": { slug: "github", title: "GitHub", hex: "181717", path: "M1 1" },
    "preact.json": { slug: "preact", title: "Preact", hex: "673AB8", path: "M2 2" },
    "python.json": { slug: "python", title: "Python", hex: "3776AB", path: "M3 3" },
    "react.json": { slug: "react", title: "React", hex: "61DAFB", path: "M4 4" },
};

function store()
{
    const requested : string[] = [];
    const icons = createIconStore(async (file) =>
    {
        requested.push(file);
        return FILES[file] ?? null;
    });
    return { icons, requested };
}

describe("Icon store", () =>
{
    it("returns an icon by slug, ignoring case", async () =>
    {
        const { icons } = store();
        expect((await icons.getIcon("GitHub"))?.path).toBe("M1 1");
        expect((await icons.getIcon("react"))?.title).toBe("React");
    });

    it("returns null for unknown or malformed slugs without reading files", async () =>
    {
        const { icons, requested } = store();
        expect(await icons.getIcon("nonexistenticon12345")).toBeNull();
        expect(await icons.getIcon("../secret")).toBeNull();
        expect(await icons.getIcon("")).toBeNull();
        expect(requested).toEqual(["nonexistenticon12345.json"]);
    });

    it("reads each icon file once", async () =>
    {
        const { icons, requested } = store();
        await icons.getIcon("react");
        await icons.getIcon("react");
        expect(requested).toEqual(["react.json"]);
    });

    it("puts exact matches first and respects the limit", async () =>
    {
        const { icons } = store();
        const found = await icons.searchIcons("react", 10);
        expect(found.map(icon => icon.slug)).toEqual(["react", "preact"]);
        expect((await icons.searchIcons("react", 1)).map(icon => icon.slug)).toEqual(["react"]);
        expect(await icons.searchIcons("", 10)).toEqual([]);
    });

    it("returns the popular icons that exist", async () =>
    {
        const { icons } = store();
        const popular = (await icons.getPopularIcons(40)).map(icon => icon.slug);
        expect(popular).toContain("react");
        expect(popular).toContain("github");
    });
});

describe("generateIconSVG", () =>
{
    it("scales a 24px Simple Icons path to the requested size", () =>
    {
        const svg = generateIconSVG("M4 4", 10, 17.5, 24, "#000000");
        expect(svg).toContain("scale(1)");
        expect(svg).toContain("fill=\"#000000\"");
        expect(svg).toContain("<path d=\"M4 4\"");
    });
});
