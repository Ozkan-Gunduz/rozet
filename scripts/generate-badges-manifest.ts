import fs from 'node:fs';
import path from 'node:path';

interface BadgeRecipe {
    labels: string[];
    colors: string[];
    textColors: string[];
    lang: 'tr' | 'en';
    icon?: string;
    iconPanel?: number;
}

/**
 * Generates a manifest of all badges in the public/badges directory
 * This runs at build time to create a static list for Cloudflare Workers
 */
function generateBadgesManifest() {
    const badgesDir = path.join(process.cwd(), 'public', 'badges');
    const outputPath = path.join(process.cwd(), 'server', 'data', 'badges-manifest.ts');
    
    // Ensure output directory exists
    const outputDir = path.dirname(outputPath);
    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }
    
    if (!fs.existsSync(badgesDir)) {
        console.error('Badges directory not found:', badgesDir);
        process.exit(1);
    }
    
    // Read all files in the badges directory
    const files = fs.readdirSync(badgesDir);
    
    // Filter for only .svg files
    const svgFiles = files
        .filter(file => file.endsWith('.svg'))
        .sort(); // Sort alphabetically
    
    // Badge definitions used by scripts/build-badges.py: they let the site recolour
    // a badge and open it in the generator
    const recipes = new Map<string, BadgeRecipe>();
    for (const dataFile of ['tr-badges.json', 'made-with.json']) {
        const dataPath = path.join(process.cwd(), 'data', dataFile);
        if (!fs.existsSync(dataPath)) {
            continue;
        }
        for (const def of JSON.parse(fs.readFileSync(dataPath, 'utf8'))) {
            recipes.set(`${def.file}.svg`, {
                labels: def.labels,
                colors: def.colors,
                textColors: def.textColors ?? def.labels.map(() => def.textColor ?? '#FFFFFF'),
                lang: def.lang ?? 'tr',
                ...(def.iconSlug ? { icon: def.iconSlug, iconPanel: def.iconPanel ?? 0 } : {}),
            });
        }
    }

    // Map to badge objects
    const badges = svgFiles.map(filename => {
        // Badges with a readable <title> (the Turkish collection) keep it as their name;
        // older badges have a slug title, so their name comes from the file name
        const svg = fs.readFileSync(path.join(badgesDir, filename), 'utf8');
        const title = svg.match(/<title>([^<]+)<\/title>/)?.[1]
            ?.replace(/&amp;/g, '&').replace(/&apos;/g, "'").replace(/&quot;/g, '"');
        const lang = /data-lang="tr"/.test(svg) ? 'tr' : 'en';
        const name = title && /\s/.test(title) ? title : filename
            .replace('.svg', '')
            .split('-')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
        
        return {
            filename,
            path: `/badges/${filename}`,
            name,
            lang,
            ...(recipes.has(filename) ? { recipe: recipes.get(filename) } : {}),
        };
    });
    
    // Generate TypeScript file
    const tsContent = `// Auto-generated file - do not edit manually
// Generated at build time from public/badges directory

export interface Badge {
    filename: string;
    path: string;
    name: string;
    lang: 'tr' | 'en';
    recipe?: {
        labels: string[];
        colors: string[];
        textColors: string[];
        lang: 'tr' | 'en';
        icon?: string;
        iconPanel?: number;
    };
}

export const badges: Badge[] = ${JSON.stringify(badges, null, 4)};

export const count = ${badges.length};

export default { badges, count };
`;
    
    fs.writeFileSync(outputPath, tsContent);
    
    console.log(`✓ Generated badges manifest: ${badges.length} badges`);
}

generateBadgesManifest();
