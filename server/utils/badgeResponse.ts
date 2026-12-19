import { createError } from "h3";
import type { H3Event } from "h3";

import { charWidthFactor, escapeXml, parseBadgeLang, transformBadgeText } from "../../shared/utils/badgeText";
import type { BadgeLang } from "../../shared/utils/badgeText";
import { BADGE_DEFAULTS, normaliseColor } from "../../shared/utils/badgeDefaults";
import { generateIconSVG, useIcons } from "./icons";
import type { IconData } from "~/shared/types/icon";
import { outlineText } from "./textOutline";
import { setSvgHeaders } from "./svgResponse";

interface BadgeConfig {
    panels: number;
    lang: BadgeLang;
    primaryLabel: string;
    secondaryLabel: string;
    tertiaryLabel ?: string;
    primaryBGColor: string;
    primaryTextColor: string;
    secondaryBGColor: string;
    secondaryTextColor: string;
    tertiaryBGColor ?: string;
    tertiaryTextColor ?: string;
    primaryFontSize ?: number;
    secondaryFontSize ?: number;
    tertiaryFontSize ?: number;
    primaryFontWeight ?: number;
    secondaryFontWeight ?: number;
    tertiaryFontWeight ?: number;
    primaryLetterSpacing ?: number;
    secondaryLetterSpacing ?: number;
    tertiaryLetterSpacing ?: number;
    primaryFontFamily ?: string;
    secondaryFontFamily ?: string;
    tertiaryFontFamily ?: string;
    primaryTextTransform ?: string;
    secondaryTextTransform ?: string;
    tertiaryTextTransform ?: string;
    // Icon configuration
    primaryIcon ?: string;
    primaryIconColor ?: string;
    primaryIconSize ?: number;
    primaryIconPosition ?: "left" | "right";
    secondaryIcon ?: string;
    secondaryIconColor ?: string;
    secondaryIconSize ?: number;
    secondaryIconPosition ?: "left" | "right";
    tertiaryIcon ?: string;
    tertiaryIconColor ?: string;
    tertiaryIconSize ?: number;
    tertiaryIconPosition ?: "left" | "right";
    // Badge styling
    scale ?: number;
    borderRadius ?: number;
    // Text decorations
    primaryTextDecoration ?: string;
    primaryFontStyle ?: string;
    secondaryTextDecoration ?: string;
    secondaryFontStyle ?: string;
    tertiaryTextDecoration ?: string;
    tertiaryFontStyle ?: string;
    // Text styling advanced
    primaryTextShadowColor ?: string;
    primaryTextShadowOffsetX ?: number;
    primaryTextShadowOffsetY ?: number;
    primaryTextShadowBlur ?: number;
    primaryTextRotation ?: number;
    primaryTextOpacity ?: number;
    primaryFontVariant ?: string;
    secondaryTextShadowColor ?: string;
    secondaryTextShadowOffsetX ?: number;
    secondaryTextShadowOffsetY ?: number;
    secondaryTextShadowBlur ?: number;
    secondaryTextRotation ?: number;
    secondaryTextOpacity ?: number;
    secondaryFontVariant ?: string;
    tertiaryTextShadowColor ?: string;
    tertiaryTextShadowOffsetX ?: number;
    tertiaryTextShadowOffsetY ?: number;
    tertiaryTextShadowBlur ?: number;
    tertiaryTextRotation ?: number;
    tertiaryTextOpacity ?: number;
    tertiaryFontVariant ?: string;
}

// Default values for badge styling
const DEFAULTS = BADGE_DEFAULTS;

function getTransformedText(text : string, transform ?: string, lang ?: BadgeLang) : string
{
    return transformBadgeText(text, transform, lang);
}

function buildTextStyle(
    textTransform : string,
    textDecoration ?: string,
    fontStyle ?: string
) : string
{
    const styles : string[] = [];
    
    if (textTransform && textTransform !== "none")
    {
        styles.push(`text-transform: ${textTransform}`);
    }
    
    if (textDecoration && textDecoration !== "none")
    {
        styles.push(`text-decoration: ${textDecoration}`);
    }
    
    if (fontStyle && fontStyle !== "normal")
    {
        styles.push(`font-style: ${fontStyle}`);
    }
    
    return styles.length > 0 ? styles.join("; ") : "";
}

function buildTextShadowFilter(
    shadowColor : string,
    offsetX : number,
    offsetY : number,
    blur : number,
    filterId : string
) : string
{
    if (shadowColor === "transparent" || (offsetX === 0 && offsetY === 0 && blur === 0))
    {
        return "";
    }
    
    return `<filter id="${filterId}" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="${blur}" />
        <feOffset dx="${offsetX}" dy="${offsetY}" result="offsetblur" />
        <feFlood flood-color="${shadowColor}" />
        <feComposite in2="offsetblur" operator="in" />
        <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
        </feMerge>
    </filter>`;
}

/**
 * The text of one panel. Drawn as outlines (a <path>) whenever the bundled
 * fonts cover it, so it looks the same without web fonts: in <img> tags,
 * Confluence, mail clients and PNG exports. Falls back to <text> for
 * italic, decorated or small-caps text and for characters without a glyph.
 */
function buildText(
    text : string,
    x : number,
    y : number,
    fontSize : number,
    fontFamily : string,
    fill : string,
    letterSpacing : number,
    fontWeight : number,
    textTransform : string,
    textDecoration : string,
    fontStyle : string,
    rotation : number,
    opacity : number,
    fontVariant : string,
    shadowFilterId : string
) : string
{
    const rotationTransform = rotation !== 0 ? ` transform="rotate(${rotation} ${x} ${y})"` : "";
    const filter = shadowFilterId ? ` filter="url(#${shadowFilterId})"` : "";
    const opacityAttr = opacity !== 1 ? ` fill-opacity="${opacity}"` : "";

    const plain = (!textDecoration || textDecoration === "none")
        && (!fontStyle || fontStyle === "normal")
        && (!fontVariant || fontVariant === "normal");
    const outline = plain ? outlineText(text, fontFamily, fontWeight, fontSize, letterSpacing) : null;
    if (outline)
    {
        const d = outline.path(x, y);
        return d ? `<path d="${d}" fill="${fill}"${opacityAttr}${rotationTransform}${filter} />` : "";
    }

    const style = buildTextStyle(textTransform, textDecoration, fontStyle);
    const fontVariantAttr = fontVariant !== "normal" ? ` font-variant="${fontVariant}"` : "";
    return `<text x="${x}" y="${y}" dy="0.35em" font-size="${fontSize}" font-family="${fontFamily}, sans-serif" fill="${fill}" text-anchor="middle" letter-spacing="${letterSpacing}" font-weight="${fontWeight}" fill-opacity="${opacity}"${fontVariantAttr}${rotationTransform}${filter}${style ? ` style="${style}"` : ""}>${escapeXml(text)}</text>`;
}

function calculateTextWidth(
    text : string,
    fontSize : number,
    fontWeight : number = 600,
    letterSpacing : number = 2,
    fontFamily : string = "Roboto"
) : number
{
    const outline = outlineText(text, fontFamily, fontWeight, fontSize, letterSpacing);
    if (outline)
    {
        return outline.width;
    }

    // Estimate for text the bundled fonts do not cover
    // This approximates browser rendering with per-character width estimation
    
    // Base character width ratios (relative to font size)
    let charWidthRatio = 0.6; // Default ratio
    
    // Adjust for font weight
    if (fontWeight >= 900)
    {
        charWidthRatio = 0.68; // Extra bold
    }
    else if (fontWeight >= 700)
    {
        charWidthRatio = 0.64; // Bold
    }
    else if (fontWeight >= 600)
    {
        charWidthRatio = 0.62; // Semi-bold
    }
    
    // Adjust for font family (Montserrat is wider than Roboto)
    if (fontFamily === "Montserrat")
    {
        charWidthRatio *= 1.08;
    }
    
    // Account for variable character widths
    // Uppercase letters and some characters are wider
    let totalCharWidth = 0;
    const chars = Array.from(text);
    for (const char of chars)
    {
        totalCharWidth += charWidthRatio * charWidthFactor(char) * fontSize;
    }
    
    // Add letter spacing (SVG applies spacing after each character)
    const spacingWidth = chars.length * (letterSpacing || 0);
    
    // Add a small buffer for rendering variations
    const buffer = fontSize * 0.1;
    
    return totalCharWidth + spacingWidth + buffer;
}

interface PanelIcons
{
    primary : IconData | null;
    secondary : IconData | null;
    tertiary : IconData | null;
}

function generateSVG(config : BadgeConfig, icons : PanelIcons) : string
{
    const scale = config.scale || DEFAULTS.scale;
    const borderRadius = config.borderRadius || DEFAULTS.borderRadius;
    
    const primaryFontSize = config.primaryFontSize || DEFAULTS.primaryFontSize;
    const secondaryFontSize = config.secondaryFontSize || DEFAULTS.secondaryFontSize;
    const tertiaryFontSize = config.tertiaryFontSize || DEFAULTS.tertiaryFontSize;
    const primaryFontWeight = config.primaryFontWeight || DEFAULTS.primaryFontWeight;
    const secondaryFontWeight = config.secondaryFontWeight || DEFAULTS.secondaryFontWeight;
    const tertiaryFontWeight = config.tertiaryFontWeight || DEFAULTS.tertiaryFontWeight;
    const primaryLetterSpacing = config.primaryLetterSpacing || DEFAULTS.primaryLetterSpacing;
    const secondaryLetterSpacing = config.secondaryLetterSpacing || DEFAULTS.secondaryLetterSpacing;
    const tertiaryLetterSpacing = config.tertiaryLetterSpacing || DEFAULTS.tertiaryLetterSpacing;
    const primaryFontFamily = config.primaryFontFamily || DEFAULTS.primaryFontFamily;
    const secondaryFontFamily = config.secondaryFontFamily || DEFAULTS.secondaryFontFamily;
    const tertiaryFontFamily = config.tertiaryFontFamily || DEFAULTS.tertiaryFontFamily;
    
    // Text decorations
    const primaryTextDecoration = config.primaryTextDecoration || DEFAULTS.primaryTextDecoration;
    const primaryFontStyle = config.primaryFontStyle || DEFAULTS.primaryFontStyle;
    const secondaryTextDecoration = config.secondaryTextDecoration || DEFAULTS.secondaryTextDecoration;
    const secondaryFontStyle = config.secondaryFontStyle || DEFAULTS.secondaryFontStyle;
    const tertiaryTextDecoration = config.tertiaryTextDecoration || DEFAULTS.tertiaryTextDecoration;
    const tertiaryFontStyle = config.tertiaryFontStyle || DEFAULTS.tertiaryFontStyle;
    
    // Advanced text styling
    const primaryTextShadowColor = config.primaryTextShadowColor || DEFAULTS.primaryTextShadowColor;
    const primaryTextShadowOffsetX = config.primaryTextShadowOffsetX ?? DEFAULTS.primaryTextShadowOffsetX;
    const primaryTextShadowOffsetY = config.primaryTextShadowOffsetY ?? DEFAULTS.primaryTextShadowOffsetY;
    const primaryTextShadowBlur = config.primaryTextShadowBlur ?? DEFAULTS.primaryTextShadowBlur;
    const primaryTextRotation = config.primaryTextRotation ?? DEFAULTS.primaryTextRotation;
    const primaryTextOpacity = config.primaryTextOpacity ?? DEFAULTS.primaryTextOpacity;
    const primaryFontVariant = config.primaryFontVariant || DEFAULTS.primaryFontVariant;
    
    const secondaryTextShadowColor = config.secondaryTextShadowColor || DEFAULTS.secondaryTextShadowColor;
    const secondaryTextShadowOffsetX = config.secondaryTextShadowOffsetX ?? DEFAULTS.secondaryTextShadowOffsetX;
    const secondaryTextShadowOffsetY = config.secondaryTextShadowOffsetY ?? DEFAULTS.secondaryTextShadowOffsetY;
    const secondaryTextShadowBlur = config.secondaryTextShadowBlur ?? DEFAULTS.secondaryTextShadowBlur;
    const secondaryTextRotation = config.secondaryTextRotation ?? DEFAULTS.secondaryTextRotation;
    const secondaryTextOpacity = config.secondaryTextOpacity ?? DEFAULTS.secondaryTextOpacity;
    const secondaryFontVariant = config.secondaryFontVariant || DEFAULTS.secondaryFontVariant;
    
    const tertiaryTextShadowColor = config.tertiaryTextShadowColor || DEFAULTS.tertiaryTextShadowColor;
    const tertiaryTextShadowOffsetX = config.tertiaryTextShadowOffsetX ?? DEFAULTS.tertiaryTextShadowOffsetX;
    const tertiaryTextShadowOffsetY = config.tertiaryTextShadowOffsetY ?? DEFAULTS.tertiaryTextShadowOffsetY;
    const tertiaryTextShadowBlur = config.tertiaryTextShadowBlur ?? DEFAULTS.tertiaryTextShadowBlur;
    const tertiaryTextRotation = config.tertiaryTextRotation ?? DEFAULTS.tertiaryTextRotation;
    const tertiaryTextOpacity = config.tertiaryTextOpacity ?? DEFAULTS.tertiaryTextOpacity;
    const tertiaryFontVariant = config.tertiaryFontVariant || DEFAULTS.tertiaryFontVariant;

    // Icon configuration
    const primaryIconSize = config.primaryIconSize || 16;
    const secondaryIconSize = config.secondaryIconSize || 16;
    const tertiaryIconSize = config.tertiaryIconSize || 16;
    const primaryIconPosition = config.primaryIconPosition || "left";
    const secondaryIconPosition = config.secondaryIconPosition || "left";
    const tertiaryIconPosition = config.tertiaryIconPosition || "left";

    // Transform text first, then calculate width on the transformed text
    const transformedPrimaryText = getTransformedText(config.primaryLabel, config.primaryTextTransform, config.lang);
    const transformedSecondaryText = getTransformedText(config.secondaryLabel, config.secondaryTextTransform, config.lang);
    const transformedTertiaryText
    = config.panels === 3 ? getTransformedText(config.tertiaryLabel || "", config.tertiaryTextTransform, config.lang) : "";

    // Calculate text widths, adding space for icons if present
    const primaryIconPadding = config.primaryIcon ? primaryIconSize + 8 : 0;
    const secondaryIconPadding = config.secondaryIcon ? secondaryIconSize + 8 : 0;
    const tertiaryIconPadding = config.tertiaryIcon ? tertiaryIconSize + 8 : 0;

    const primaryWidth
    = calculateTextWidth(transformedPrimaryText, primaryFontSize, primaryFontWeight, primaryLetterSpacing, primaryFontFamily) + 20 + primaryIconPadding;
    const secondaryWidth
    = calculateTextWidth(transformedSecondaryText, secondaryFontSize, secondaryFontWeight, secondaryLetterSpacing, secondaryFontFamily) + 20 + secondaryIconPadding;
    const tertiaryWidth
    = config.panels === 3
        ? calculateTextWidth(transformedTertiaryText, tertiaryFontSize, tertiaryFontWeight, tertiaryLetterSpacing, tertiaryFontFamily) + 20 + tertiaryIconPadding
        : 0;

    const totalWidth = primaryWidth + secondaryWidth + (config.panels === 3 ? tertiaryWidth : 0);
    const badgeHeight = 35;
    
    // Apply scale
    const scaledWidth = totalWidth * scale;
    const scaledHeight = badgeHeight * scale;

    // Build configuration metadata as JSON
    // Use the same fallback logic as rendering: iconColor || textColor
    const metadata = {
        panels: config.panels,
        primaryIcon: config.primaryIcon,
        primaryIconColor: config.primaryIcon ? (config.primaryIconColor || config.primaryTextColor) : undefined,
        primaryIconSize: config.primaryIcon ? (config.primaryIconSize || 16) : undefined,
        primaryIconPosition: config.primaryIcon ? (config.primaryIconPosition || "left") : undefined,
        secondaryIcon: config.secondaryIcon,
        secondaryIconColor: config.secondaryIcon ? (config.secondaryIconColor || config.secondaryTextColor) : undefined,
        secondaryIconSize: config.secondaryIcon ? (config.secondaryIconSize || 16) : undefined,
        secondaryIconPosition: config.secondaryIcon ? (config.secondaryIconPosition || "left") : undefined,
        tertiaryIcon: config.tertiaryIcon,
        tertiaryIconColor: config.tertiaryIcon ? (config.tertiaryIconColor || config.tertiaryTextColor) : undefined,
        tertiaryIconSize: config.tertiaryIcon ? (config.tertiaryIconSize || 16) : undefined,
        tertiaryIconPosition: config.tertiaryIcon ? (config.tertiaryIconPosition || "left") : undefined,
    };

    // Remove undefined values
    Object.keys(metadata).forEach(key => metadata[key as keyof typeof metadata] === undefined && delete metadata[key as keyof typeof metadata]);

    // Text is drawn as outlines, so screen readers get it from the title
    const title = escapeXml([transformedPrimaryText, transformedSecondaryText, transformedTertiaryText]
        .filter(text => text !== "").join(" "));
    let svg = `<svg xmlns="http://www.w3.org/2000/svg" lang="${config.lang}" width="${scaledWidth}" height="${scaledHeight}" viewBox="0 0 ${totalWidth} ${badgeHeight}" role="img" aria-label="${title}"><title>${title}</title>`;
    
    // Add scale group if scale is not 1
    const needsScaleGroup = scale !== 1;
    
    // Add metadata as a comment for easy extraction
    if (Object.keys(metadata).length > 1) { // More than just 'panels'
        svg += `<!--${JSON.stringify(metadata).replace(/--/g, "-\\u002d")}-->`;
    }
    
    // Add SVG filters for text shadows
    const primaryShadowFilter = buildTextShadowFilter(primaryTextShadowColor, primaryTextShadowOffsetX, primaryTextShadowOffsetY, primaryTextShadowBlur, "primaryShadow");
    const secondaryShadowFilter = buildTextShadowFilter(secondaryTextShadowColor, secondaryTextShadowOffsetX, secondaryTextShadowOffsetY, secondaryTextShadowBlur, "secondaryShadow");
    const tertiaryShadowFilter = buildTextShadowFilter(tertiaryTextShadowColor, tertiaryTextShadowOffsetX, tertiaryTextShadowOffsetY, tertiaryTextShadowBlur, "tertiaryShadow");
    
    if (primaryShadowFilter || secondaryShadowFilter || tertiaryShadowFilter)
    {
        svg += "<defs>";
        if (primaryShadowFilter) svg += primaryShadowFilter;
        if (secondaryShadowFilter) svg += secondaryShadowFilter;
        if (tertiaryShadowFilter) svg += tertiaryShadowFilter;
        svg += "</defs>";
    }

    // Primary panel with left corners rounded
    if (borderRadius > 0)
    {
        svg += `<path d="M ${borderRadius} 0 L ${primaryWidth} 0 L ${primaryWidth} ${badgeHeight} L ${borderRadius} ${badgeHeight} Q 0 ${badgeHeight} 0 ${badgeHeight - borderRadius} L 0 ${borderRadius} Q 0 0 ${borderRadius} 0 Z" fill="${config.primaryBGColor}" />`;
    }
    else
    {
        svg += `<rect width="${primaryWidth}" height="${badgeHeight}" fill="${config.primaryBGColor}" />`;
    }

    // Secondary panel
    if (config.panels === 2)
    {
        // Right corners rounded when 2 panels
        if (borderRadius > 0)
        {
            svg += `<path d="M ${primaryWidth} 0 L ${primaryWidth + secondaryWidth - borderRadius} 0 Q ${primaryWidth + secondaryWidth} 0 ${primaryWidth + secondaryWidth} ${borderRadius} L ${primaryWidth + secondaryWidth} ${badgeHeight - borderRadius} Q ${primaryWidth + secondaryWidth} ${badgeHeight} ${primaryWidth + secondaryWidth - borderRadius} ${badgeHeight} L ${primaryWidth} ${badgeHeight} Z" fill="${config.secondaryBGColor}" />`;
        }
        else
        {
            svg += `<rect x="${primaryWidth}" width="${secondaryWidth}" height="${badgeHeight}" fill="${config.secondaryBGColor}" />`;
        }
    }
    else
    {
        // No rounding when 3 panels
        svg += `<rect x="${primaryWidth}" width="${secondaryWidth}" height="${badgeHeight}" fill="${config.secondaryBGColor}" />`;
    }

    // Tertiary panel (if applicable) with right corners rounded
    if (config.panels === 3)
    {
        if (borderRadius > 0)
        {
            svg += `<path d="M ${primaryWidth + secondaryWidth} 0 L ${primaryWidth + secondaryWidth + tertiaryWidth - borderRadius} 0 Q ${primaryWidth + secondaryWidth + tertiaryWidth} 0 ${primaryWidth + secondaryWidth + tertiaryWidth} ${borderRadius} L ${primaryWidth + secondaryWidth + tertiaryWidth} ${badgeHeight - borderRadius} Q ${primaryWidth + secondaryWidth + tertiaryWidth} ${badgeHeight} ${primaryWidth + secondaryWidth + tertiaryWidth - borderRadius} ${badgeHeight} L ${primaryWidth + secondaryWidth} ${badgeHeight} Z" fill="${config.tertiaryBGColor}" />`;
        }
        else
        {
            svg += `<rect x="${primaryWidth + secondaryWidth}" width="${tertiaryWidth}" height="${badgeHeight}" fill="${config.tertiaryBGColor}" />`;
        }
    }

    // Primary icon and text
    if (config.primaryIcon)
    {
        const iconData = icons.primary;
        if (iconData)
        {
            const iconColor = config.primaryIconColor || config.primaryTextColor;
            const textOffset = primaryIconPosition === "left" ? (primaryIconSize + 4) / 2 : -(primaryIconSize + 4) / 2;
            const textWidth = calculateTextWidth(transformedPrimaryText, primaryFontSize, primaryFontWeight, primaryLetterSpacing, primaryFontFamily);
            const baseIconX = primaryIconPosition === "left"
                ? (primaryWidth / 2) - (textWidth / 2) - primaryIconSize - 4
                : (primaryWidth / 2) + (textWidth / 2) + 4;
            // Add minimum 10px padding from panel edges
            const iconX = primaryIconPosition === "left"
                ? Math.max(10, baseIconX)
                : Math.min(primaryWidth - primaryIconSize - 10, baseIconX);
            
            svg += generateIconSVG(iconData.path, iconX, 17.5, primaryIconSize, iconColor);
            const primaryShadowFilterId = primaryShadowFilter ? "primaryShadow" : "";
            const primaryText = buildText(
                transformedPrimaryText, (primaryWidth / 2) + textOffset, 17.5, primaryFontSize, primaryFontFamily,
                config.primaryTextColor, primaryLetterSpacing, primaryFontWeight,
                config.primaryTextTransform || DEFAULTS.primaryTextTransform,
                primaryTextDecoration, primaryFontStyle,
                primaryTextRotation, primaryTextOpacity, primaryFontVariant, primaryShadowFilterId
            );
            svg += primaryText;
        }
        else
        {
            const primaryShadowFilterId = primaryShadowFilter ? "primaryShadow" : "";
            const primaryText = buildText(
                transformedPrimaryText, primaryWidth / 2, 17.5, primaryFontSize, primaryFontFamily,
                config.primaryTextColor, primaryLetterSpacing, primaryFontWeight,
                config.primaryTextTransform || DEFAULTS.primaryTextTransform,
                primaryTextDecoration, primaryFontStyle,
                primaryTextRotation, primaryTextOpacity, primaryFontVariant, primaryShadowFilterId
            );
            svg += primaryText;
        }
    }
    else
    {
        const primaryShadowFilterId = primaryShadowFilter ? "primaryShadow" : "";
        const primaryText = buildText(
            transformedPrimaryText, primaryWidth / 2, 17.5, primaryFontSize, primaryFontFamily,
            config.primaryTextColor, primaryLetterSpacing, primaryFontWeight,
            config.primaryTextTransform || DEFAULTS.primaryTextTransform,
            primaryTextDecoration, primaryFontStyle,
            primaryTextRotation, primaryTextOpacity, primaryFontVariant, primaryShadowFilterId
        );
        svg += primaryText;
    }

    // Secondary icon and text
    if (config.secondaryIcon)
    {
        const iconData = icons.secondary;
        if (iconData)
        {
            const iconColor = config.secondaryIconColor || config.secondaryTextColor;
            const textOffset = secondaryIconPosition === "left" ? (secondaryIconSize + 4) / 2 : -(secondaryIconSize + 4) / 2;
            const textWidth = calculateTextWidth(transformedSecondaryText, secondaryFontSize, secondaryFontWeight, secondaryLetterSpacing, secondaryFontFamily);
            const baseIconX = secondaryIconPosition === "left"
                ? (secondaryWidth / 2) - (textWidth / 2) - secondaryIconSize - 4
                : (secondaryWidth / 2) + (textWidth / 2) + 4;
            // Add minimum 10px padding from panel edges
            const iconX = primaryWidth + (secondaryIconPosition === "left"
                ? Math.max(10, baseIconX)
                : Math.min(secondaryWidth - secondaryIconSize - 10, baseIconX));
            
            svg += generateIconSVG(iconData.path, iconX, 17.5, secondaryIconSize, iconColor);
            const secondaryShadowFilterId = secondaryShadowFilter ? "secondaryShadow" : "";
            const secondaryText = buildText(
                transformedSecondaryText, primaryWidth + (secondaryWidth / 2) + textOffset, 17.5, secondaryFontSize, secondaryFontFamily,
                config.secondaryTextColor, secondaryLetterSpacing, secondaryFontWeight,
                config.secondaryTextTransform || DEFAULTS.secondaryTextTransform,
                secondaryTextDecoration, secondaryFontStyle,
                secondaryTextRotation, secondaryTextOpacity, secondaryFontVariant, secondaryShadowFilterId
            );
            svg += secondaryText;
        }
        else
        {
            const secondaryShadowFilterId = secondaryShadowFilter ? "secondaryShadow" : "";
            const secondaryText = buildText(
                transformedSecondaryText, primaryWidth + secondaryWidth / 2, 17.5, secondaryFontSize, secondaryFontFamily,
                config.secondaryTextColor, secondaryLetterSpacing, secondaryFontWeight,
                config.secondaryTextTransform || DEFAULTS.secondaryTextTransform,
                secondaryTextDecoration, secondaryFontStyle,
                secondaryTextRotation, secondaryTextOpacity, secondaryFontVariant, secondaryShadowFilterId
            );
            svg += secondaryText;
        }
    }
    else
    {
        const secondaryShadowFilterId = secondaryShadowFilter ? "secondaryShadow" : "";
        const secondaryText = buildText(
            transformedSecondaryText, primaryWidth + secondaryWidth / 2, 17.5, secondaryFontSize, secondaryFontFamily,
            config.secondaryTextColor, secondaryLetterSpacing, secondaryFontWeight,
            config.secondaryTextTransform || DEFAULTS.secondaryTextTransform,
            secondaryTextDecoration, secondaryFontStyle,
            secondaryTextRotation, secondaryTextOpacity, secondaryFontVariant, secondaryShadowFilterId
        );
        svg += secondaryText;
    }

    // Tertiary icon and text (if applicable)
    if (config.panels === 3)
    {
        if (config.tertiaryIcon)
        {
            const iconData = icons.tertiary;
            if (iconData)
            {
                const iconColor = config.tertiaryIconColor || config.tertiaryTextColor;
                const textOffset = tertiaryIconPosition === "left" ? (tertiaryIconSize + 4) / 2 : -(tertiaryIconSize + 4) / 2;
                const textWidth = calculateTextWidth(transformedTertiaryText, tertiaryFontSize, tertiaryFontWeight, tertiaryLetterSpacing, tertiaryFontFamily);
                const baseIconX = tertiaryIconPosition === "left"
                    ? (tertiaryWidth / 2) - (textWidth / 2) - tertiaryIconSize - 4
                    : (tertiaryWidth / 2) + (textWidth / 2) + 4;
                // Add minimum 10px padding from panel edges
                const iconX = primaryWidth + secondaryWidth + (tertiaryIconPosition === "left"
                    ? Math.max(10, baseIconX)
                    : Math.min(tertiaryWidth - tertiaryIconSize - 10, baseIconX));
                
                svg += generateIconSVG(iconData.path, iconX, 17.5, tertiaryIconSize, iconColor);
                const tertiaryShadowFilterId = tertiaryShadowFilter ? "tertiaryShadow" : "";
                const tertiaryText = buildText(
                    transformedTertiaryText, primaryWidth + secondaryWidth + (tertiaryWidth / 2) + textOffset, 17.5, tertiaryFontSize, tertiaryFontFamily,
                    config.tertiaryTextColor, tertiaryLetterSpacing, tertiaryFontWeight,
                    config.tertiaryTextTransform || DEFAULTS.tertiaryTextTransform,
                    tertiaryTextDecoration, tertiaryFontStyle,
                    tertiaryTextRotation, tertiaryTextOpacity, tertiaryFontVariant, tertiaryShadowFilterId
                );
                svg += tertiaryText;
            }
            else
            {
                const tertiaryShadowFilterId = tertiaryShadowFilter ? "tertiaryShadow" : "";
                const tertiaryText = buildText(
                    transformedTertiaryText, primaryWidth + secondaryWidth + tertiaryWidth / 2, 17.5, tertiaryFontSize, tertiaryFontFamily,
                    config.tertiaryTextColor, tertiaryLetterSpacing, tertiaryFontWeight,
                    config.tertiaryTextTransform || DEFAULTS.tertiaryTextTransform,
                    tertiaryTextDecoration, tertiaryFontStyle,
                    tertiaryTextRotation, tertiaryTextOpacity, tertiaryFontVariant, tertiaryShadowFilterId
                );
                svg += tertiaryText;
            }
        }
        else
        {
            const tertiaryShadowFilterId = tertiaryShadowFilter ? "tertiaryShadow" : "";
            const tertiaryText = buildText(
                transformedTertiaryText, primaryWidth + secondaryWidth + tertiaryWidth / 2, 17.5, tertiaryFontSize, tertiaryFontFamily,
                config.tertiaryTextColor, tertiaryLetterSpacing, tertiaryFontWeight,
                config.tertiaryTextTransform || DEFAULTS.tertiaryTextTransform,
                tertiaryTextDecoration, tertiaryFontStyle,
                tertiaryTextRotation, tertiaryTextOpacity, tertiaryFontVariant, tertiaryShadowFilterId
            );
            svg += tertiaryText;
        }
    }

    svg += "</svg>";

    return svg;
}

// ---- input limits: keep every badge small and cheap to render ----

const MAX_LABEL_LENGTH = 100;

const ALLOWED : Record<string, readonly string[]> = {
    FontFamily: ["Roboto", "Montserrat"],
    TextTransform: ["none", "uppercase", "lowercase", "capitalize"],
    TextDecoration: ["none", "underline", "line-through", "overline"],
    FontStyle: ["normal", "italic", "oblique"],
    FontVariant: ["normal", "small-caps"],
    IconPosition: ["left", "right"],
};

// [min, max] for numeric parameters, by name suffix
const RANGES : Record<string, [number, number]> = {
    FontSize: [6, 32],
    FontWeight: [100, 900],
    LetterSpacing: [-2, 10],
    IconSize: [8, 32],
    TextShadowOffsetX: [-10, 10],
    TextShadowOffsetY: [-10, 10],
    TextShadowBlur: [0, 10],
    TextRotation: [-360, 360],
    TextOpacity: [0, 1],
    scale: [0.25, 8],
    borderRadius: [0, 17],
};

function badRequest(detail : string) : Error
{
    return createError({
        statusCode: 400,
        statusMessage: "Bad Request",
        data: {
            type: "https://tools.ietf.org/html/rfc7231#section-6.5.1",
            title: "Bad Request",
            status: 400,
            detail,
        },
    });
}

/** Clamps numbers into their range and replaces unknown keywords with the default. */
function enforceLimits(config : Record<string, unknown>)
{
    for (const [key, value] of Object.entries(config))
    {
        const suffix = key.replace(/^(primary|secondary|tertiary)/, "");
        const range = RANGES[suffix];
        if (range && value !== undefined)
        {
            const number = typeof value === "number" ? value : Number.NaN;
            const fallback = (DEFAULTS as Record<string, unknown>)[key];
            config[key] = Number.isFinite(number)
                ? Math.min(Math.max(number, range[0]), range[1])
                : (typeof fallback === "number" ? fallback : undefined);
            continue;
        }
        const allowed = ALLOWED[suffix];
        if (allowed && typeof value === "string" && !allowed.includes(value))
        {
            config[key] = (DEFAULTS as Record<string, unknown>)[key] ?? allowed[0];
        }
    }
}

/**
 * Renders a badge for /api/badges/generate and the short /b/... URLs.
 * `query` holds the long parameter names (primaryLabel, primaryBGColor, ...).
 */
export async function respondWithBadge(event : H3Event, query : Record<string, unknown>) : Promise<string>
{
    try
    {
        // A repeated parameter (?a=1&a=2) arrives as an array: use the first value
        query = Object.fromEntries(Object.entries(query).map(([key, value]) =>
            [key, Array.isArray(value) ? String(value[0] ?? "") : value == null ? value : String(value)]));


        // Parse and validate required parameters
        const panels = parseInt(query.panels as string, 10) || 2;
        const primaryLabel = (query.primaryLabel as string) || "";
        const secondaryLabel = (query.secondaryLabel as string) || "";
        const tertiaryLabel = (query.tertiaryLabel as string) || "";

        // Validate panels
        if (![2, 3].includes(panels))
        {
            throw createError({
                statusCode: 400,
                statusMessage: "Bad Request",
                data: {
                    type: "https://tools.ietf.org/html/rfc7231#section-6.5.1",
                    title: "Bad Request",
                    status: 400,
                    detail: "Panels must be either 2 or 3",
                },
            });
        }

        // Validate required labels
        if (!primaryLabel || !secondaryLabel)
        {
            throw createError({
                statusCode: 400,
                statusMessage: "Bad Request",
                data: {
                    type: "https://tools.ietf.org/html/rfc7231#section-6.5.1",
                    title: "Bad Request",
                    status: 400,
                    detail: "primaryLabel and secondaryLabel are required query parameters",
                },
            });
        }

        if ([primaryLabel, secondaryLabel, tertiaryLabel].some(label => Array.from(label).length > MAX_LABEL_LENGTH))
        {
            throw badRequest(`Labels can be at most ${MAX_LABEL_LENGTH} characters`);
        }

        if (panels === 3 && !tertiaryLabel)
        {
            throw createError({
                statusCode: 400,
                statusMessage: "Bad Request",
                data: {
                    type: "https://tools.ietf.org/html/rfc7231#section-6.5.1",
                    title: "Bad Request",
                    status: 400,
                    detail: "tertiaryLabel is required when panels is 3",
                },
            });
        }

        // Build badge configuration
        const config : BadgeConfig = {
            panels,
            lang: parseBadgeLang(query.lang),
            primaryLabel,
            secondaryLabel,
            tertiaryLabel: panels === 3 ? tertiaryLabel : undefined,
            primaryBGColor: (query.primaryBGColor as string) || "#31C4F3",
            primaryTextColor: (query.primaryTextColor as string) || "#FFFFFF",
            secondaryBGColor: (query.secondaryBGColor as string) || "#389AD5",
            secondaryTextColor: (query.secondaryTextColor as string) || "#FFFFFF",
            tertiaryBGColor: panels === 3 ? (query.tertiaryBGColor as string) || "#2674A4" : undefined,
            tertiaryTextColor: panels === 3 ? (query.tertiaryTextColor as string) || "#FFFFFF" : undefined,
            primaryFontSize: query.primaryFontSize ? parseInt(query.primaryFontSize as string, 10) : DEFAULTS.primaryFontSize,
            secondaryFontSize: query.secondaryFontSize ? parseInt(query.secondaryFontSize as string, 10) : DEFAULTS.secondaryFontSize,
            tertiaryFontSize: query.tertiaryFontSize ? parseInt(query.tertiaryFontSize as string, 10) : DEFAULTS.tertiaryFontSize,
            primaryFontWeight: query.primaryFontWeight ? parseInt(query.primaryFontWeight as string, 10) : DEFAULTS.primaryFontWeight,
            secondaryFontWeight: query.secondaryFontWeight ? parseInt(query.secondaryFontWeight as string, 10) : DEFAULTS.secondaryFontWeight,
            tertiaryFontWeight: query.tertiaryFontWeight ? parseInt(query.tertiaryFontWeight as string, 10) : DEFAULTS.tertiaryFontWeight,
            primaryLetterSpacing: query.primaryLetterSpacing ? parseInt(query.primaryLetterSpacing as string, 10) : DEFAULTS.primaryLetterSpacing,
            secondaryLetterSpacing: query.secondaryLetterSpacing ? parseInt(query.secondaryLetterSpacing as string, 10) : DEFAULTS.secondaryLetterSpacing,
            tertiaryLetterSpacing: query.tertiaryLetterSpacing ? parseInt(query.tertiaryLetterSpacing as string, 10) : DEFAULTS.tertiaryLetterSpacing,
            primaryFontFamily: (query.primaryFontFamily as string) || DEFAULTS.primaryFontFamily,
            secondaryFontFamily: (query.secondaryFontFamily as string) || DEFAULTS.secondaryFontFamily,
            tertiaryFontFamily: (query.tertiaryFontFamily as string) || DEFAULTS.tertiaryFontFamily,
            primaryTextTransform: (query.primaryTextTransform as string) || DEFAULTS.primaryTextTransform,
            secondaryTextTransform: (query.secondaryTextTransform as string) || DEFAULTS.secondaryTextTransform,
            tertiaryTextTransform: (query.tertiaryTextTransform as string) || DEFAULTS.tertiaryTextTransform,
            // Icon parameters
            primaryIcon: query.primaryIcon as string | undefined,
            primaryIconColor: query.primaryIconColor as string | undefined,
            primaryIconSize: query.primaryIconSize ? parseInt(query.primaryIconSize as string, 10) : undefined,
            primaryIconPosition: (query.primaryIconPosition as "left" | "right") || "left",
            secondaryIcon: query.secondaryIcon as string | undefined,
            secondaryIconColor: query.secondaryIconColor as string | undefined,
            secondaryIconSize: query.secondaryIconSize ? parseInt(query.secondaryIconSize as string, 10) : undefined,
            secondaryIconPosition: (query.secondaryIconPosition as "left" | "right") || "left",
            tertiaryIcon: query.tertiaryIcon as string | undefined,
            tertiaryIconColor: query.tertiaryIconColor as string | undefined,
            tertiaryIconSize: query.tertiaryIconSize ? parseInt(query.tertiaryIconSize as string, 10) : undefined,
            tertiaryIconPosition: (query.tertiaryIconPosition as "left" | "right") || "left",
            // Badge styling
            scale: query.scale ? parseFloat(query.scale as string) : DEFAULTS.scale,
            borderRadius: query.borderRadius ? parseInt(query.borderRadius as string, 10) : DEFAULTS.borderRadius,
            // Text decorations
            primaryTextDecoration: (query.primaryTextDecoration as string) || DEFAULTS.primaryTextDecoration,
            primaryFontStyle: (query.primaryFontStyle as string) || DEFAULTS.primaryFontStyle,
            secondaryTextDecoration: (query.secondaryTextDecoration as string) || DEFAULTS.secondaryTextDecoration,
            secondaryFontStyle: (query.secondaryFontStyle as string) || DEFAULTS.secondaryFontStyle,
            tertiaryTextDecoration: (query.tertiaryTextDecoration as string) || DEFAULTS.tertiaryTextDecoration,
            tertiaryFontStyle: (query.tertiaryFontStyle as string) || DEFAULTS.tertiaryFontStyle,
            // Advanced text styling
            primaryTextShadowColor: (query.primaryTextShadowColor as string) || DEFAULTS.primaryTextShadowColor,
            primaryTextShadowOffsetX: query.primaryTextShadowOffsetX ? parseFloat(query.primaryTextShadowOffsetX as string) : DEFAULTS.primaryTextShadowOffsetX,
            primaryTextShadowOffsetY: query.primaryTextShadowOffsetY ? parseFloat(query.primaryTextShadowOffsetY as string) : DEFAULTS.primaryTextShadowOffsetY,
            primaryTextShadowBlur: query.primaryTextShadowBlur ? parseFloat(query.primaryTextShadowBlur as string) : DEFAULTS.primaryTextShadowBlur,
            primaryTextRotation: query.primaryTextRotation ? parseFloat(query.primaryTextRotation as string) : DEFAULTS.primaryTextRotation,
            primaryTextOpacity: query.primaryTextOpacity ? parseFloat(query.primaryTextOpacity as string) : DEFAULTS.primaryTextOpacity,
            primaryFontVariant: (query.primaryFontVariant as string) || DEFAULTS.primaryFontVariant,
            secondaryTextShadowColor: (query.secondaryTextShadowColor as string) || DEFAULTS.secondaryTextShadowColor,
            secondaryTextShadowOffsetX: query.secondaryTextShadowOffsetX ? parseFloat(query.secondaryTextShadowOffsetX as string) : DEFAULTS.secondaryTextShadowOffsetX,
            secondaryTextShadowOffsetY: query.secondaryTextShadowOffsetY ? parseFloat(query.secondaryTextShadowOffsetY as string) : DEFAULTS.secondaryTextShadowOffsetY,
            secondaryTextShadowBlur: query.secondaryTextShadowBlur ? parseFloat(query.secondaryTextShadowBlur as string) : DEFAULTS.secondaryTextShadowBlur,
            secondaryTextRotation: query.secondaryTextRotation ? parseFloat(query.secondaryTextRotation as string) : DEFAULTS.secondaryTextRotation,
            secondaryTextOpacity: query.secondaryTextOpacity ? parseFloat(query.secondaryTextOpacity as string) : DEFAULTS.secondaryTextOpacity,
            secondaryFontVariant: (query.secondaryFontVariant as string) || DEFAULTS.secondaryFontVariant,
            tertiaryTextShadowColor: (query.tertiaryTextShadowColor as string) || DEFAULTS.tertiaryTextShadowColor,
            tertiaryTextShadowOffsetX: query.tertiaryTextShadowOffsetX ? parseFloat(query.tertiaryTextShadowOffsetX as string) : DEFAULTS.tertiaryTextShadowOffsetX,
            tertiaryTextShadowOffsetY: query.tertiaryTextShadowOffsetY ? parseFloat(query.tertiaryTextShadowOffsetY as string) : DEFAULTS.tertiaryTextShadowOffsetY,
            tertiaryTextShadowBlur: query.tertiaryTextShadowBlur ? parseFloat(query.tertiaryTextShadowBlur as string) : DEFAULTS.tertiaryTextShadowBlur,
            tertiaryTextRotation: query.tertiaryTextRotation ? parseFloat(query.tertiaryTextRotation as string) : DEFAULTS.tertiaryTextRotation,
            tertiaryTextOpacity: query.tertiaryTextOpacity ? parseFloat(query.tertiaryTextOpacity as string) : DEFAULTS.tertiaryTextOpacity,
            tertiaryFontVariant: (query.tertiaryFontVariant as string) || DEFAULTS.tertiaryFontVariant,
        };

        enforceLimits(config as unknown as Record<string, unknown>);

        // Every remaining string ends up inside an SVG attribute: escape it so a
        // crafted value (e.g. a colour of `"><script>`) cannot inject markup.
        const rawKeys = new Set(["primaryLabel", "secondaryLabel", "tertiaryLabel", "primaryIcon", "secondaryIcon", "tertiaryIcon"]);
        const mutableConfig = config as unknown as Record<string, unknown>;
        for (const [key, value] of Object.entries(mutableConfig))
        {
            if (typeof value === "string" && !rawKeys.has(key))
            {
                const normalised = key.endsWith("Color") ? normaliseColor(value) : value;
                mutableConfig[key] = escapeXml(normalised);
            }
        }

        // Generate SVG
        // Icons are read from static files (see server/utils/icons.ts)
        const iconStore = useIcons(event);
        const [primaryIcon, secondaryIcon, tertiaryIcon] = await Promise.all([
            config.primaryIcon ? iconStore.getIcon(config.primaryIcon) : null,
            config.secondaryIcon ? iconStore.getIcon(config.secondaryIcon) : null,
            config.panels === 3 && config.tertiaryIcon ? iconStore.getIcon(config.tertiaryIcon) : null,
        ]);
        const svg = generateSVG(config, { primary: primaryIcon, secondary: secondaryIcon, tertiary: tertiaryIcon });

        // Set response headers for SVG
        setSvgHeaders(event);

        return svg;
    }
    catch (error)
    {
    // If it's already a createError, rethrow it
        if (error && typeof error === "object" && "statusCode" in error)
        {
            throw error;
        }

        console.error("Error generating badge:", error);
        throw createError({
            statusCode: 500,
            statusMessage: "Internal Server Error",
            data: {
                type: "https://tools.ietf.org/html/rfc7231#section-6.6.1",
                title: "Internal Server Error",
                status: 500,
                detail: "Failed to generate badge",
            },
        });
    }
}
