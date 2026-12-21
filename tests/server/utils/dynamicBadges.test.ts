import { describe, it, expect } from "vitest";

import {
    COLORS,
    githubActionsStatus,
    isBranch,
    isGithubRepo,
    isMavenCoordinate,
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
