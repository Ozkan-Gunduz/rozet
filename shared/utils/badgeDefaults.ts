/**
 * Default values of every badge parameter. Shared by the badge API (server)
 * and the generator (client), so short URLs can leave out anything that is
 * already the default.
 */
export const BADGE_DEFAULTS = {
    primaryBGColor: "#31C4F3",
    primaryTextColor: "#FFFFFF",
    secondaryBGColor: "#389AD5",
    secondaryTextColor: "#FFFFFF",
    tertiaryBGColor: "#2674A4",
    tertiaryTextColor: "#FFFFFF",
    primaryFontSize: 12,
    secondaryFontSize: 12,
    tertiaryFontSize: 12,
    primaryFontWeight: 600,
    secondaryFontWeight: 900,
    tertiaryFontWeight: 500,
    primaryLetterSpacing: 2,
    secondaryLetterSpacing: 2,
    tertiaryLetterSpacing: 2,
    primaryFontFamily: "Roboto",
    secondaryFontFamily: "Montserrat",
    tertiaryFontFamily: "Roboto",
    primaryTextTransform: "uppercase",
    secondaryTextTransform: "uppercase",
    tertiaryTextTransform: "uppercase",
    primaryIconSize: 16,
    secondaryIconSize: 16,
    tertiaryIconSize: 16,
    primaryIconPosition: "left",
    secondaryIconPosition: "left",
    tertiaryIconPosition: "left",
    scale: 1,
    borderRadius: 0,
    primaryTextDecoration: "none",
    primaryFontStyle: "normal",
    secondaryTextDecoration: "none",
    secondaryFontStyle: "normal",
    tertiaryTextDecoration: "none",
    tertiaryFontStyle: "normal",
    primaryTextShadowColor: "transparent",
    primaryTextShadowOffsetX: 0,
    primaryTextShadowOffsetY: 0,
    primaryTextShadowBlur: 0,
    primaryTextRotation: 0,
    primaryTextOpacity: 1,
    primaryFontVariant: "normal",
    secondaryTextShadowColor: "transparent",
    secondaryTextShadowOffsetX: 0,
    secondaryTextShadowOffsetY: 0,
    secondaryTextShadowBlur: 0,
    secondaryTextRotation: 0,
    secondaryTextOpacity: 1,
    secondaryFontVariant: "normal",
    tertiaryTextShadowColor: "transparent",
    tertiaryTextShadowOffsetX: 0,
    tertiaryTextShadowOffsetY: 0,
    tertiaryTextShadowBlur: 0,
    tertiaryTextRotation: 0,
    tertiaryTextOpacity: 1,
    tertiaryFontVariant: "normal",
} as const;

/** "e30a17" → "#e30a17"; anything that is not bare hex is returned unchanged. */
export function normaliseColor(value : string) : string
{
    return /^(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(value) ? `#${value}` : value;
}
