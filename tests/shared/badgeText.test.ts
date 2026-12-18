import { describe, it, expect } from "vitest";
import { charWidthFactor, escapeXml, parseBadgeLang, transformBadgeText } from "../../shared/utils/badgeText";

describe("transformBadgeText", () =>
{
    it("uses Turkish casing by default", () =>
    {
        expect(transformBadgeText("çay ile derlendi", "uppercase")).toBe("ÇAY İLE DERLENDİ");
        expect(transformBadgeText("ISPARTA IĞDIR", "lowercase")).toBe("ısparta ığdır");
        expect(transformBadgeText("istanbul", "capitalize")).toBe("İstanbul");
    });

    it("uses English casing when asked", () =>
    {
        expect(transformBadgeText("made with linux", "uppercase", "en")).toBe("MADE WITH LINUX");
        expect(transformBadgeText("LINUX", "lowercase", "en")).toBe("linux");
    });

    it("keeps English casing for brand and tech names in Turkish mode", () =>
    {
        expect(transformBadgeText("spring boot", "uppercase")).toBe("SPRING BOOT");
        expect(transformBadgeText("Spring Boot ile yazıldı", "uppercase")).toBe("SPRING BOOT İLE YAZILDI");
        expect(transformBadgeText("github actions", "uppercase")).toBe("GITHUB ACTIONS");
        expect(transformBadgeText("api hazır", "uppercase")).toBe("API HAZIR");
        expect(transformBadgeText("build passing", "uppercase")).toBe("BUILD PASSING");
        expect(transformBadgeText("made with linux", "uppercase")).toBe("MADE WITH LINUX");
        expect(transformBadgeText("LINUX", "lowercase")).toBe("linux");
        expect(transformBadgeText("ci/cd hazır", "uppercase")).toBe("CI/CD HAZIR");
    });

    it("keeps Turkish casing for Turkish words", () =>
    {
        expect(transformBadgeText("ile derlendi", "uppercase")).toBe("İLE DERLENDİ");
        expect(transformBadgeText("izmir'de kodlandı", "uppercase")).toBe("İZMİR'DE KODLANDI");
        expect(transformBadgeText("mini proje", "uppercase")).toBe("MİNİ PROJE");
        expect(transformBadgeText("spring boot ile", "capitalize")).toBe("Spring boot ile");
    });

    it("leaves text alone for transform none", () =>
    {
        expect(transformBadgeText("Çay ile", "none")).toBe("Çay ile");
    });
});

describe("parseBadgeLang", () =>
{
    it("accepts en and falls back to tr", () =>
    {
        expect(parseBadgeLang("en")).toBe("en");
        expect(parseBadgeLang("tr")).toBe("tr");
        expect(parseBadgeLang(undefined)).toBe("tr");
        expect(parseBadgeLang("<script>")).toBe("tr");
    });
});

describe("charWidthFactor", () =>
{
    it("treats dotted İ and dotless ı as narrow", () =>
    {
        expect(charWidthFactor("İ")).toBe(charWidthFactor("I"));
        expect(charWidthFactor("ı")).toBe(charWidthFactor("i"));
    });

    it("sizes Turkish letters like their Latin counterparts", () =>
    {
        expect(charWidthFactor("ş")).toBe(charWidthFactor("s"));
        expect(charWidthFactor("Ç")).toBe(charWidthFactor("C"));
        expect(charWidthFactor("ğ")).toBe(charWidthFactor("g"));
    });
});

describe("escapeXml", () =>
{
    it("escapes markup characters", () =>
    {
        expect(escapeXml(`"><script>alert('x')</script>&`))
            .toBe("&quot;&gt;&lt;script&gt;alert(&apos;x&apos;)&lt;/script&gt;&amp;");
    });
});
