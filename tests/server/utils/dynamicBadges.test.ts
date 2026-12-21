import { describe, it, expect } from "vitest";

import {
    COLORS,
    githubActionsStatus,
    isBranch,
    isGithubRepo,
    isMavenCoordinate,
    isStableVersion,
    mavenCentralVersion,
} from "../../../server/utils/dynamicBadges";
import type { Fetcher } from "../../../server/utils/dynamicBadges";

/** A fake fetch: answers by URL prefix and records what was asked. */
function fakeFetch(routes : Record<string, () => Response>)
{
    const calls : { url : string; headers : Record<string, string> }[] = [];
    const fetcher : Fetcher = async (url, init) =>
    {
        calls.push({ url, headers: (init?.headers ?? {}) as Record<string, string> });
        const match = Object.keys(routes).find(prefix => url.startsWith(prefix));
        return match ? routes[match]!() : new Response("not found", { status: 404 });
    };
    return { fetcher, calls };
}

const json = (data : unknown) => () => new Response(JSON.stringify(data), { status: 200 });

describe("name checks", () =>
{
    it("accepts real coordinates and repos", () =>
    {
        expect(isMavenCoordinate("org.springframework.boot", "spring-boot")).toBe(true);
        expect(isGithubRepo("Ozkan-Gunduz", "rozet")).toBe(true);
        expect(isBranch("release/1.x")).toBe(true);
    });

    it("rejects anything that could change the URL", () =>
    {
        expect(isMavenCoordinate("org..evil", "x")).toBe(false);
        expect(isMavenCoordinate("org/evil", "x")).toBe(false);
        expect(isMavenCoordinate("org", "x?y")).toBe(false);
        expect(isGithubRepo("a/b", "c")).toBe(false);
        expect(isGithubRepo("owner", "..")).toBe(false);
        expect(isBranch("../../admin")).toBe(false);
        expect(isBranch("main?x=1")).toBe(false);
    });
});

describe("mavenCentralVersion", () =>
{
    it("reads the release from maven-metadata.xml", async () =>
    {
        const { fetcher, calls } = fakeFetch({
            "https://repo1.maven.org/maven2/org/springframework/boot/spring-boot/maven-metadata.xml": () =>
                new Response("<metadata><versioning><latest>3.5.0-M1</latest><release>3.4.1</release></versioning></metadata>"),
        });
        const result = await mavenCentralVersion(fetcher, "org.springframework.boot", "spring-boot", "tr");
        expect(result).toEqual({ value: "v3.4.1", color: COLORS.maven, ok: true });
        expect(calls.length).toBe(1);
    });

    it("says not found for unknown artifacts and never fetches bad names", async () =>
    {
        const { fetcher, calls } = fakeFetch({});
        expect((await mavenCentralVersion(fetcher, "com.example", "missing", "en")).value).toBe("NOT FOUND");
        expect((await mavenCentralVersion(fetcher, "../etc", "passwd", "tr")).value).toBe("BULUNAMADI");
        expect(calls.length).toBe(1);
    });

    it("shows unknown when the registry fails", async () =>
    {
        const fetcher : Fetcher = async () => { throw new Error("timeout"); };
        const result = await mavenCentralVersion(fetcher, "a.b", "c", "tr");
        expect(result.ok).toBe(false);
        expect(result.value).toBe("BİLİNMİYOR");
    });
});

describe("stable versions", () =>
{
    const version = async (release : string, versions : string[]) =>
    {
        const list = versions.map(v => `<version>${v}</version>`).join("");
        const { fetcher } = fakeFetch({ "https://repo1.maven.org/": () => new Response(
            `<metadata><versioning><release>${release}</release><versions>${list}</versions></versioning></metadata>`) });
        return (await mavenCentralVersion(fetcher, "a.b", "c", "tr")).value;
    };

    it("tells stable versions from pre-releases", () =>
    {
        const stable = ["4.2.1", "33.8.0-jre", "5.6.15.Final", "2.0.0.RELEASE", "9.4.0.v20161208", "42.7.4"];
        const unstable = ["6.2.0-M1", "2.0.0-rc.1", "1.0.0-alpha01", "3.0.0-BETA", "1.0b4", "2.1-SNAPSHOT", "7.0.0.CR1"];
        expect(stable.filter(v => !isStableVersion(v))).toEqual([]);
        expect(unstable.filter(isStableVersion)).toEqual([]);
    });

    it("skips a milestone and picks the highest stable version, not the last listed", async () =>
    {
        expect(await version("6.2.0-M1", ["5.14.0", "6.0.9", "6.1.10", "6.1.2", "6.2.0-M1", "5.14.1"])).toBe("v6.1.10");
    });

    it("ignores date versions and falls back to pre-releases when nothing is stable", async () =>
    {
        expect(await version("2.0-RC1", ["20030203.000550", "1.9", "2.0-RC1"])).toBe("v1.9");
        expect(await version("0.1.0-beta2", ["0.1.0-beta1", "0.1.0-beta2"])).toBe("v0.1.0-beta2");
    });
});

describe("fallback and failure reasons", () =>
{
    it("asks the mirror when the repository refuses", async () =>
    {
        const { fetcher, calls } = fakeFetch({
            "https://repo1.maven.org/": () => new Response("no", { status: 403 }),
            "https://maven-central.storage-download.googleapis.com/": () =>
                new Response("<metadata><versioning><release>2.0.0</release></versioning></metadata>"),
        });
        expect((await mavenCentralVersion(fetcher, "a.b", "c", "tr")).value).toBe("v2.0.0");
        expect(calls.length).toBe(2);
    });

    it("keeps the status codes when nothing answers", async () =>
    {
        const down = fakeFetch({ "https://": () => new Response("no", { status: 429 }) });
        expect((await mavenCentralVersion(down.fetcher, "a.b", "c", "tr")).reason).toBe("maven-429-maven-429");
        const github = { owner: "acme", repo: "down", branch: "main", lang: "tr" as const };
        expect((await githubActionsStatus(down.fetcher, github)).reason).toBe("github-notoken-429");
        expect((await githubActionsStatus(down.fetcher, { ...github, token: "s3cret" })).reason).toBe("github-token-429");
    });

    it("ignores skipped runs", async () =>
    {
        const { fetcher } = fakeFetch({ "https://api.github.com/": json({ workflow_runs: [
            { status: "completed", conclusion: "skipped" },
            { status: "completed", conclusion: "success" },
        ] }) });
        expect((await githubActionsStatus(fetcher, { owner: "acme", repo: "skip", branch: "main", lang: "en" })).value).toBe("PASSING");
    });
});

describe("githubActionsStatus", () =>
{
    const runs = (status : string, conclusion : string | null) => json({ workflow_runs: [{ status, conclusion }] });

    it("uses the default branch and reports a passing run", async () =>
    {
        const { fetcher, calls } = fakeFetch({
            "https://api.github.com/repos/acme/app/actions/runs": runs("completed", "success"),
            "https://api.github.com/repos/acme/app": json({ default_branch: "main" }),
        });
        const result = await githubActionsStatus(fetcher, { owner: "acme", repo: "app", lang: "tr", token: "t0ken" });
        expect(result).toEqual({ value: "GEÇİYOR", color: COLORS.passing, ok: true });
        expect(calls[1]!.url).toContain("branch=main");
        expect(calls[1]!.headers.Authorization).toBe("Bearer t0ken");
    });

    it("reads one workflow on a given branch, without looking up the repo", async () =>
    {
        const { fetcher, calls } = fakeFetch({
            "https://api.github.com/repos/acme/lib/actions/workflows/ci.yml/runs": runs("completed", "failure"),
        });
        const result = await githubActionsStatus(fetcher, { owner: "acme", repo: "lib", workflow: "ci.yml", branch: "dev", lang: "en" });
        expect(result.value).toBe("FAILING");
        expect(result.color).toBe(COLORS.failing);
        expect(calls.length).toBe(1);
        expect(calls[0]!.headers.Authorization).toBeUndefined();
    });

    it("reports running and not found", async () =>
    {
        const running = fakeFetch({ "https://api.github.com/repos/acme/x/actions/runs": runs("in_progress", null) });
        expect((await githubActionsStatus(running.fetcher, { owner: "acme", repo: "x", branch: "main", lang: "en" })).value).toBe("RUNNING");

        const missing = fakeFetch({});
        expect((await githubActionsStatus(missing.fetcher, { owner: "nobody", repo: "nothing", lang: "tr" })).value).toBe("BULUNAMADI");
    });

    it("rejects bad workflow names without calling GitHub", async () =>
    {
        const { fetcher, calls } = fakeFetch({});
        const result = await githubActionsStatus(fetcher, { owner: "acme", repo: "app", workflow: "../../secrets", branch: "main", lang: "en" });
        expect(result.value).toBe("NOT FOUND");
        expect(calls.length).toBe(0);
    });
});
