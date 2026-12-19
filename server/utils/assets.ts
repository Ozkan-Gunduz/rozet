import { getRequestURL } from "h3";
import type { H3Event } from "h3";

interface AssetsBinding
{
    fetch : (request : Request) => Promise<Response>;
}

/** Reads a file from the site's static assets: the Workers binding in production, HTTP in dev. */
export function fetchAsset(event : H3Event, pathname : string) : Promise<Response>
{
    const url = new URL(pathname, getRequestURL(event));
    const env = (event.context as { cloudflare?: { env?: { ASSETS?: AssetsBinding } } }).cloudflare?.env;
    return env?.ASSETS ? env.ASSETS.fetch(new Request(url)) : fetch(url);
}
