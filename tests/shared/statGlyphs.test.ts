import { describe, it, expect } from "vitest";
import fs from "node:fs";

import { layoutText } from "../../shared/utils/glyphLayout";
import { STAT_GLYPHS } from "../../app/data/statGlyphs";

const locales = ["tr", "en"].map(code => JSON.parse(fs.readFileSync(`i18n/locales/${code}.json`, "utf8")));

describe("home page counter glyphs", () =>
{
    it("cover every counter label in both languages", () =>
    {
        for (const messages of locales)
        {
            for (const key of ["stats_badges", "stats_icons", "stats_fun"])
            {
                expect(layoutText(STAT_GLYPHS.label, messages[key], 12, 2) === null).toBe(false);
            }
        }
    });

    it("cover numbers formatted for Turkish and English", () =>
    {
        for (const tag of ["tr-TR", "en-US"])
        {
            const text = new Intl.NumberFormat(tag).format(1234567);
            expect(layoutText(STAT_GLYPHS.number, text, 12, 2) === null).toBe(false);
        }
        expect(layoutText(STAT_GLYPHS.number, "∞", 20, 2) === null).toBe(false);
    });
});
