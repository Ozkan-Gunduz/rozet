import { describe, it, expect } from "vitest";
import { outlineText } from "../../../server/utils/textOutline";

describe("outlineText", () =>
{
    it("measures text with the bundled font metrics", () =>
    {
        const outline = outlineText("ÇAY", "Roboto", 600, 12, 2);
        expect(outline === null).toBe(false);
        // three glyphs plus spacing after each, like getBBox() in the generator
        const bare = outlineText("ÇAY", "Roboto", 600, 12, 0)!;
        expect(Math.round((outline!.width - bare.width) * 100) / 100).toBe(6);
    });

    it("draws absolute path data around the centre", () =>
    {
        const d = outlineText("I", "Montserrat", 900, 12, 0)!.path(50, 17.5);
        expect(d.startsWith("M")).toBe(true);
        expect(d.includes("NaN")).toBe(false);
        // Montserrat Black "I" is a plain rectangle
        expect(d).toBe("M48.58 21.7V13.3H51.42V21.7Z");
    });

    it("snaps other weights to the nearest bundled one", () =>
    {
        expect(outlineText("A", "Roboto", 800, 12, 0)!.width).toBe(outlineText("A", "Roboto", 900, 12, 0)!.width);
    });

    it("returns null for unknown fonts and missing glyphs", () =>
    {
        expect(outlineText("A", "Comic Sans", 400, 12, 0)).toBeNull();
        expect(outlineText("çay ☕", "Roboto", 600, 12, 0)).toBeNull();
    });
});
