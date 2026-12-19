import fs from "node:fs";
import path from "node:path";
import * as simpleIcons from "simple-icons";

/**
 * Writes the Simple Icons set to public/icons/ as static files:
 *   index.json     [[slug, title, hex], ...] for search
 *   <slug>.json    { slug, title, hex, path } for one icon
 *
 * The worker reads them through the static assets binding instead of bundling
 * the whole icon set (several MB of JavaScript) into server code.
 * Runs before `npm run build`.
 */

interface SimpleIcon
{
    slug : string;
    title : string;
    hex : string;
    path : string;
}

const outDir = path.join(process.cwd(), "public", "icons");
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

const index : [string, string, string][] = [];
for (const [key, value] of Object.entries(simpleIcons))
{
    if (!key.startsWith("si") || typeof value !== "object" || value === null || !("path" in value))
    {
        continue;
    }
    const icon = value as SimpleIcon;
    if (!/^[a-z0-9_-]+$/.test(icon.slug))
    {
        continue;
    }
    index.push([icon.slug, icon.title, icon.hex]);
    fs.writeFileSync(
        path.join(outDir, `${icon.slug}.json`),
        JSON.stringify({ slug: icon.slug, title: icon.title, hex: icon.hex, path: icon.path }),
    );
}

index.sort((a, b) => a[0].localeCompare(b[0]));
fs.writeFileSync(path.join(outDir, "index.json"), JSON.stringify(index));
console.log(`✓ Wrote ${index.length} icons to public/icons/`);
