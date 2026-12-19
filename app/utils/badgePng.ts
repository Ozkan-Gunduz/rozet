/**
 * PNG export for Outlook signatures, Teams and other places that refuse SVG.
 * Rozet's badges draw their text as outlines, so the canvas needs no web fonts.
 */

/** Draws an SVG document onto a canvas `scale` times its size and returns it as PNG. */
export async function svgToPngBlob(svg : string, scale = 3) : Promise<Blob>
{
    const doc = new DOMParser().parseFromString(svg, "image/svg+xml");
    const root = doc.documentElement;
    const viewBox = (root.getAttribute("viewBox") ?? "").split(/[\s,]+/).map(Number);
    const width = parseFloat(root.getAttribute("width") ?? "") || viewBox[2] || 100;
    const height = parseFloat(root.getAttribute("height") ?? "") || viewBox[3] || 35;

    const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml;charset=utf-8" }));
    try
    {
        const image = new Image();
        image.decoding = "async";
        image.src = url;
        await image.decode();

        const canvas = document.createElement("canvas");
        canvas.width = Math.ceil(width * scale);
        canvas.height = Math.ceil(height * scale);
        const context = canvas.getContext("2d");
        if (!context)
        {
            throw new Error("Canvas is not available");
        }
        context.drawImage(image, 0, 0, canvas.width, canvas.height);

        return await new Promise<Blob>((resolve, reject) =>
            canvas.toBlob(blob => (blob ? resolve(blob) : reject(new Error("PNG export failed"))), "image/png"));
    }
    finally
    {
        URL.revokeObjectURL(url);
    }
}

export function saveBlob(blob : Blob, filename : string)
{
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Fetches a badge from this site and saves it as `<name>.png`. */
export async function downloadBadgePng(src : string, filename : string, scale = 3)
{
    const response = await fetch(src);
    if (!response.ok)
    {
        throw new Error(`Badge could not be loaded (${response.status})`);
    }
    const blob = await svgToPngBlob(await response.text(), scale);
    saveBlob(blob, filename.replace(/\.svg$/i, "") + ".png");
}
