import { describe, it, expect } from "vitest";

import { badgeHasColors } from "../../shared/utils/badgeColors";

const svg = "<svg><rect fill=\"#E30A17\"/><rect fill=\"#389ad5\"/><path fill=\"#FFFFFF\"/></svg>";

describe("badgeHasColors", () =>
{
    it("accepts the badge that was asked for, whatever the case", () =>
    {
        expect(badgeHasColors(svg, ["#e30a17", "#389AD5"])).toBe(true);
    });

    it("rejects an older badge and pages that are not badges", () =>
    {
        expect(badgeHasColors(svg, ["#00ff00", "#389AD5"])).toBe(false);
        expect(badgeHasColors("<html>Blocked</html>", [])).toBe(false);
    });
});
