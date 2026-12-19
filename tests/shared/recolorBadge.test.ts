import { describe, it, expect } from "vitest";
import { isRecolorable, parseColorList, recolorBadgeSvg } from "../../shared/utils/recolorBadge";

const SVG = `<svg data-rozet="1">
  <rect data-panel="0" x="0" width="10" height="35" fill="#111111"/>
  <path data-panel="0" fill="#FFFFFF" d="M0 0"/>
  <rect data-panel="1" x="10" width="10" height="35" fill="#222222"/>
  <path data-panel="1" fill="#FFFFFF" transform="scale(1)" d="M1 1"/>
  <path data-panel="1" fill="#FFFFFF" d="M2 2"/>
</svg>`;

describe("parseColorList", () =>
{
    it("accepts hex with or without # and drops anything else", () =>
    {
        expect(parseColorList("e30a17,,#1F2937")).toEqual(["#e30a17", null, "#1F2937"]);
        expect(parseColorList('red,"><script>')).toEqual([null, null]);
        expect(parseColorList(undefined)).toEqual([]);
    });
});

describe("recolorBadgeSvg", () =>
{
    it("changes backgrounds and text per panel", () =>
    {
        const out = recolorBadgeSvg(SVG, ["#e30a17", null], [null, "#000000"]);
        expect(out).toContain('<rect data-panel="0" x="0" width="10" height="35" fill="#e30a17"/>');
        expect(out).toContain('<rect data-panel="1" x="10" width="10" height="35" fill="#222222"/>');
        expect(out).toContain('<path data-panel="0" fill="#FFFFFF" d="M0 0"/>');
        expect(out).toContain('<path data-panel="1" fill="#000000" transform="scale(1)" d="M1 1"/>');
        expect(out).toContain('<path data-panel="1" fill="#000000" d="M2 2"/>');
    });

    it("only recolours Rozet's own badges", () =>
    {
        expect(isRecolorable(SVG)).toBe(true);
        expect(isRecolorable("<svg><rect style=\"fill: #fff\"/></svg>")).toBe(false);
    });
});
