/**
 * Dynamic badges: values read from Maven Central and GitHub Actions.
 *
 *   /d/maven/org.springframework.boot/spring-boot      MAVEN CENTRAL | v3.4.1
 *   /d/ci/Ozkan-Gunduz/rozet?workflow=ci.yml           CI | GEÇİYOR
 *
 * Only these fixed hosts are ever contacted, and every name in the URL is
 * checked against a pattern first, so the site cannot be used as a proxy.
 */

export type BadgeLang = "tr" | "en";

export type Fetcher = (url : string, init ?: RequestInit) => Promise<Response>;

/** What a provider found: the right-hand text, its colour, and whether it is real data. */
export interface DynamicValue
{
    value : string;
    color : string;
    ok : boolean;
    /** Why there is no real data, e.g. "github-403"; written to the SVG as data-source-error. */
    reason ?: string;
}

const TIMEOUT_MS = 5000;

export const COLORS = {
    passing: "#16A34A",
    failing: "#DC2626",
    neutral: "#6B7280",
    maven: "#C71A36",
} as const;

const TEXT : Record<string, Record<BadgeLang, string>> = {
    passing: { tr: "GEÇİYOR", en: "PASSING" },
    failing: { tr: "BAŞARISIZ", en: "FAILING" },
    cancelled: { tr: "İPTAL", en: "CANCELLED" },
    running: { tr: "ÇALIŞIYOR", en: "RUNNING" },
    unknown: { tr: "BİLİNMİYOR", en: "UNKNOWN" },
    notFound: { tr: "BULUNAMADI", en: "NOT FOUND" },
};

export function unknownValue(lang : BadgeLang, key : keyof typeof TEXT = "unknown") : DynamicValue
{
    return { value: TEXT[key]![lang], color: COLORS.neutral, ok: false };
}

// ---- name patterns: nothing else ever reaches a URL ----

const MAVEN_NAME = /^[A-Za-z0-9_-]+(\.[A-Za-z0-9_-]+)*$/;
const GITHUB_OWNER = /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,38})$/;
const GITHUB_REPO = /^[A-Za-z0-9._-]{1,100}$/;
const GITHUB_WORKFLOW = /^(?:\d{1,20}|[A-Za-z0-9._-]{1,100}\.ya?ml)$/;
const GITHUB_BRANCH = /^(?!.*\.\.)(?!\/)[A-Za-z0-9._/-]{1,100}$/;

export function isMavenCoordinate(group : string, artifact : string) : boolean
{
    return group.length <= 200 && artifact.length <= 200 && MAVEN_NAME.test(group) && MAVEN_NAME.test(artifact);
}

export function isGithubRepo(owner : string, repo : string) : boolean
{
    return GITHUB_OWNER.test(owner) && GITHUB_REPO.test(repo) && repo !== "." && repo !== "..";
}

export function isWorkflow(workflow : string) : boolean
{
    return GITHUB_WORKFLOW.test(workflow);
}

export function isBranch(branch : string) : boolean
{
    return GITHUB_BRANCH.test(branch);
}

/**
 * "Unknown" with its cause: logged, and kept as a short code such as
 * "github-403" or "maven-TimeoutError". Never includes headers (token).
 */
function failed(lang : BadgeLang, source : string, cause : unknown) : DynamicValue
{
    const detail = cause instanceof Error ? `${cause.name}: ${cause.message}` : String(cause);
    console.warn(`[dynamic badge] ${source}: ${detail}`);
    const code = cause instanceof Error ? cause.name : String(cause);
    return { ...unknownValue(lang), reason: `${source}-${code}`.replace(/[^A-Za-z0-9-]/g, "") };
}

/** A source that answered, but not with something usable. */
class SourceError extends Error
{
    code : number | string;

    constructor(code : number | string)
    {
        super(String(code));
        this.code = code;
    }
}

function causeOf(error : unknown) : unknown
{
    return error instanceof SourceError ? error.code : error;
}

async function getWithTimeout(fetcher : Fetcher, url : string, headers : Record<string, string>) : Promise<Response>
{
    return fetcher(url, { headers, signal: AbortSignal.timeout(TIMEOUT_MS) });
}

// ---- Maven Central ----

const PRE_RELEASE = /^\d*(?:alpha|beta|milestone|snapshot|preview|pre|canary|nightly|eap|dev|ea|rc|cr|a|b|m)\d*$/i;

/** "6.2.0-M1", "2.0.0-rc.1" and "1.0b4" are not stable; "33.8.0-jre" and "5.6.Final" are. */
export function isStableVersion(version : string) : boolean
{
    return !version.split(/[.\-_+]/).some(part => PRE_RELEASE.test(part));
}

function compareVersions(a : string, b : string) : number
{
    const [left, right] = [a, b].map(version => (version.match(/^\d+(?:\.\d+)*/)?.[0] ?? "0").split(".").map(Number));
    for (let i = 0; i < Math.max(left!.length, right!.length); i++)
    {
        const difference = (left![i] ?? 0) - (right![i] ?? 0);
        if (difference !== 0)
        {
            return difference;
        }
    }
    return 0;
}

/**
 * The newest stable version in a maven-metadata.xml: <release> when it is
 * stable, otherwise the highest stable one listed. Projects that have only
 * ever published pre-releases show the newest of those.
 */
function latestStable(xml : string) : string | undefined
{
    const release = xml.match(/<release>\s*([^<\s]{1,64})\s*<\/release>/)?.[1]
        ?? xml.match(/<latest>\s*([^<\s]{1,64})\s*<\/latest>/)?.[1];
    if (release && isStableVersion(release))
    {
        return release;
    }
    const stable = [...xml.matchAll(/<version>\s*([^<\s]{1,64})\s*<\/version>/g)]
        .map(match => match[1]!)
        // some old projects have dates as versions (20030203.000550), which would always win
        .filter(version => /^\d{1,5}(?:\D|$)/.test(version) && isStableVersion(version));
    return stable.length > 0
        ? stable.reduce((best, version) => (compareVersions(version, best) >= 0 ? version : best))
        : release;
}

type MavenLookup = { version : string } | "missing";

// Same files, different hosts: the second is asked only when the first refuses or fails.
// (search.maven.org is not used: its index lags months behind.)
const MAVEN_REPOSITORIES = [
    "https://repo1.maven.org/maven2",
    "https://maven-central.storage-download.googleapis.com/maven2",
];

/** Latest release from the maven-metadata.xml of one repository. */
async function lookUpMaven(fetcher : Fetcher, repository : string, group : string, artifact : string) : Promise<MavenLookup>
{
    const url = `${repository}/${group.replace(/\./g, "/")}/${artifact}/maven-metadata.xml`;
    const response = await getWithTimeout(fetcher, url, { "User-Agent": "rozet.dev badges" });
    if (response.status === 404)
    {
        return "missing";
    }
    if (!response.ok)
    {
        throw new SourceError(response.status);
    }
    const xml = await response.text();
    const version = latestStable(xml);
    if (!version)
    {
        throw new SourceError("noversion");
    }
    return { version };
}

/** Latest version on Maven Central (no account or token needed). */
export async function mavenCentralVersion(fetcher : Fetcher, group : string, artifact : string, lang : BadgeLang) : Promise<DynamicValue>
{
    if (!isMavenCoordinate(group, artifact))
    {
        return unknownValue(lang, "notFound");
    }
    let firstFailure : DynamicValue | undefined;
    for (const repository of MAVEN_REPOSITORIES)
    {
        try
        {
            const found = await lookUpMaven(fetcher, repository, group, artifact);
            return found === "missing"
                ? unknownValue(lang, "notFound")
                : { value: `v${found.version}`, color: COLORS.maven, ok: true };
        }
        catch (error)
        {
            const failure = failed(lang, "maven", causeOf(error));
            firstFailure = firstFailure
                ? { ...firstFailure, reason: `${firstFailure.reason}-${failure.reason}` }
                : failure;
        }
    }
    return firstFailure!;
}

// ---- GitHub Actions ----

function githubHeaders(token ?: string) : Record<string, string>
{
    const headers : Record<string, string> = {
        "Accept": "application/vnd.github+json",
        "User-Agent": "rozet.dev badges",
        "X-GitHub-Api-Version": "2022-11-28",
    };
    if (token)
    {
        headers.Authorization = `Bearer ${token}`;
    }
    return headers;
}

// default branches change rarely: remember them for an hour per worker
const defaultBranches = new Map<string, { branch : string; until : number }>();
const BRANCH_TTL_MS = 60 * 60 * 1000;

async function defaultBranch(fetcher : Fetcher, owner : string, repo : string, token ?: string) : Promise<string | null | "missing">
{
    const key = `${owner}/${repo}`.toLowerCase();
    const known = defaultBranches.get(key);
    if (known && known.until > Date.now())
    {
        return known.branch;
    }
    const response = await getWithTimeout(fetcher, `https://api.github.com/repos/${owner}/${repo}`, githubHeaders(token));
    if (response.status === 404)
    {
        return "missing";
    }
    if (!response.ok)
    {
        throw new SourceError(response.status);
    }
    const data = await response.json() as { default_branch?: unknown };
    if (typeof data.default_branch !== "string" || !isBranch(data.default_branch))
    {
        return null;
    }
    if (defaultBranches.size > 500)
    {
        defaultBranches.clear();
    }
    defaultBranches.set(key, { branch: data.default_branch, until: Date.now() + BRANCH_TTL_MS });
    return data.default_branch;
}

interface WorkflowRun
{
    status ?: string;
    conclusion ?: string | null;
}

/**
 * Result of the newest workflow run on the branch (the default branch unless
 * one is given), for one workflow file or for all of them.
 */
export async function githubActionsStatus(
    fetcher : Fetcher,
    options : { owner : string; repo : string; workflow ?: string; branch ?: string; token ?: string; lang : BadgeLang },
) : Promise<DynamicValue>
{
    const { owner, repo, workflow, token, lang } = options;
    if (!isGithubRepo(owner, repo) || (workflow && !isWorkflow(workflow)) || (options.branch && !isBranch(options.branch)))
    {
        return unknownValue(lang, "notFound");
    }
    try
    {
        const branch = options.branch ?? await defaultBranch(fetcher, owner, repo, token);
        if (branch === "missing")
        {
            return unknownValue(lang, "notFound");
        }
        if (!branch)
        {
            return unknownValue(lang);
        }
        const base = `https://api.github.com/repos/${owner}/${repo}/actions`;
        const path = workflow ? `${base}/workflows/${encodeURIComponent(workflow)}/runs` : `${base}/runs`;
        const url = `${path}?branch=${encodeURIComponent(branch)}&exclude_pull_requests=true&per_page=10`;
        const response = await getWithTimeout(fetcher, url, githubHeaders(token));
        if (response.status === 404)
        {
            return unknownValue(lang, "notFound");
        }
        if (!response.ok)
        {
            throw new SourceError(response.status);
        }
        const data = await response.json() as { workflow_runs?: WorkflowRun[] };
        // skipped runs (e.g. a workflow whose conditions did not match) say nothing about the build
        const run = data.workflow_runs?.find(({ conclusion }) => conclusion !== "skipped" && conclusion !== "neutral");
        if (!run)
        {
            return unknownValue(lang);
        }
        if (run.status !== "completed")
        {
            return { value: TEXT.running![lang], color: COLORS.neutral, ok: true };
        }
        switch (run.conclusion)
        {
            case "success":
                return { value: TEXT.passing![lang], color: COLORS.passing, ok: true };
            case "failure":
            case "timed_out":
            case "startup_failure":
                return { value: TEXT.failing![lang], color: COLORS.failing, ok: true };
            case "cancelled":
                return { value: TEXT.cancelled![lang], color: COLORS.neutral, ok: true };
            default:
                return unknownValue(lang);
        }
    }
    catch (error)
    {
        return failed(lang, token ? "github-token" : "github-notoken", causeOf(error));
    }
}
