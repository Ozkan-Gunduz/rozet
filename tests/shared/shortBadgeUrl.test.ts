import { describe, it, expect } from "vitest";
import { buildShortBadgePath, decodeLabelSegment, encodeLabelSegment, expandShortBadge } from "../../shared/utils/shortBadgeUrl";

describe("label segments", () =>
{
    it("turns spaces into underscores and back", () =>
    {
        expect(encodeLabelSegment("çay ile")).toBe("%C3%A7ay_ile");
        expect(decodeLabelSegment("%C3%A7ay_ile")).toBe("çay ile");
        expect(decodeLabelSegment("çay_ile")).toBe("çay ile");
    });

    it("keeps a literal underscore with a double underscore", () =>
    {
        expect(encodeLabelSegment("snake_case kod")).toBe("snake__case_kod");
        expect(decodeLabelSegment("snake__case_kod")).toBe("snake_case kod");
    });
});

describe("expandShortBadge", () =>
{
    it("reads two labels from the path", () =>
    {
        expect(expandShortBadge("/b/%C3%A7ay_ile/derlendi", {})).toEqual({
            primaryLabel: "çay ile",
            secondaryLabel: "derlendi",
            panels: "2",
        });
    });

    it("reads three labels, strips .svg and expands colour aliases", () =>
    {
        const params = expandShortBadge("/b/mesai/d%C4%B1%C5%9F%C4%B1nda/yaz%C4%B1ld%C4%B1.svg", { c: "e30a17,,1f2937", t: "fff" });
        expect(params.panels).toBe("3");
        expect(params.tertiaryLabel).toBe("yazıldı");
        expect(params.primaryBGColor).toBe("#e30a17");
        expect(params.secondaryBGColor).toBeUndefined();
        expect(params.tertiaryBGColor).toBe("#1f2937");
        expect(params.primaryTextColor).toBe("#fff");
    });

    it("lets long parameters win over short aliases", () =>
    {
        const params = expandShortBadge("/b/a/b", { c: "e30a17", primaryBGColor: "#000000", lang: "en" });
        expect(params.primaryBGColor).toBe("#000000");
        expect(params.lang).toBe("en");
    });
});

describe("buildShortBadgePath", () =>
{
    it("drops defaults and uses aliases", () =>
    {
        expect(buildShortBadgePath({
            panels: "2",
            lang: "tr",
            primaryLabel: "çay ile",
            secondaryLabel: "derlendi",
            primaryBGColor: "#E30A17",
            primaryTextColor: "#FFFFFF",
            secondaryBGColor: "#1F2937",
            secondaryTextColor: "#FFFFFF",
            primaryFontSize: "12",
            primaryFontFamily: "Roboto",
            primaryTextTransform: "uppercase",
            secondaryFontWeight: "900",
            tertiaryBGColor: "#2674A4",
        })).toBe("/b/%C3%A7ay_ile/derlendi?c=E30A17,1F2937");
    });

    it("keeps non-default long parameters", () =>
    {
        expect(buildShortBadgePath({
            panels: "2",
            lang: "en",
            primaryLabel: "spring boot",
            secondaryLabel: "ile",
            primaryIcon: "spring",
            primaryIconColor: "#FFFFFF",
            primaryIconSize: "16",
            borderRadius: "4",
        })).toBe("/b/spring_boot/ile?i=spring&lang=en&borderRadius=4");
    });

    it("falls back to null when a label has a slash or is empty", () =>
    {
        expect(buildShortBadgePath({ panels: "2", primaryLabel: "ci/cd", secondaryLabel: "hazır" })).toBeNull();
        expect(buildShortBadgePath({ panels: "2", primaryLabel: "", secondaryLabel: "hazır" })).toBeNull();
    });

    it("round-trips through expandShortBadge", () =>
    {
        const input = { panels: "3", primaryLabel: "a_b c", secondaryLabel: "İzmir", tertiaryLabel: "x", tertiaryBGColor: "#123456" };
        const path = buildShortBadgePath(input)!;
        const [pathname, search] = path.split("?");
        const query = Object.fromEntries(new URLSearchParams(search));
        const params = expandShortBadge(pathname!, query);
        expect(params.primaryLabel).toBe("a_b c");
        expect(params.secondaryLabel).toBe("İzmir");
        expect(params.tertiaryLabel).toBe("x");
        expect(params.tertiaryBGColor).toBe("#123456");
    });
});
