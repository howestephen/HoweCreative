import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import siteContent from "./data/site-content.json";

const root = resolve(__dirname, "../..");
const vercel = JSON.parse(readFileSync(resolve(root, "vercel.json"), "utf8")) as {
  redirects?: { source: string; destination: string; permanent?: boolean }[];
};

// Slugs linked as https://howecreative.co.uk/work/<slug> from the CV PDFs
// already sent out and from the redesign's CV page.
const CV_LINKED_SLUGS = ["badger-club", "noticia-lingo", "quiver", "solana-diary", "uncx-academy", "uncx-menu", "uncx-video-system"];

const projects = (siteContent as unknown as { caseStudies: { projects: { slug: string }[] } })
  .caseStudies.projects;

describe("deploy config", () => {
  it("forwards /work/<slug> links to the study on the home page", () => {
    for (const source of ["/work/:slug", "/work/:slug/"]) {
      const redirect = vercel.redirects?.find((r) => r.source === source);
      expect(redirect, source).toEqual({ source, destination: "/?study=:slug", permanent: false });
    }
  });

  it("has a study for every slug the CVs link to", () => {
    const slugs = new Set(projects.map((p) => p.slug));
    for (const slug of CV_LINKED_SLUGS) expect(slugs, slug).toContain(slug);
  });

  it("serves everything from this deployment, with no rewrites to another site", () => {
    const rewrites = (JSON.parse(readFileSync(resolve(root, "vercel.json"), "utf8")) as {
      rewrites?: { source: string; destination: string }[];
    }).rewrites ?? [];
    for (const rewrite of rewrites) expect(rewrite.destination, rewrite.source).toMatch(/^\/(?!\/)/);
  });

  it("maps only real pages, so any other address is a 404", () => {
    const { rewrites } = JSON.parse(readFileSync(resolve(root, "vercel.json"), "utf8")) as {
      rewrites: { source: string; destination: string }[];
    };
    expect(Object.fromEntries(rewrites.map((r) => [r.source, r.destination]))).toEqual({
      "/archive": "/archive.html",
      "/cv": "/cv.html",
      "/reel": "/shell.html",
      "/reel/:slug": "/shell.html",
    });
  });

  it("sends www visitors to the one main address for good", () => {
    // Vercel's "/:path*" does not match the bare home address (seen live), so it has its own rule.
    const has = [{ type: "host", value: "www.howecreative.co.uk" }];
    expect(vercel.redirects?.slice(0, 2)).toEqual([
      { source: "/", has, destination: "https://howecreative.co.uk/", permanent: true },
      { source: "/:path*", has, destination: "https://howecreative.co.uk/:path*", permanent: true },
    ]);
  });

  it.each([["/index.html", "/"], ["/archive.html", "/archive"], ["/cv.html", "/cv"]])("sends %s to its clean address", (source, destination) => {
    expect(vercel.redirects).toContainEqual({ source, destination, permanent: true });
  });

  it("keeps crawlers out of the redesign preview", () => {
    const robots = readFileSync(resolve(root, "public/robots.txt"), "utf8");
    expect(robots).toMatch(/^User-agent: \*$/m);
    expect(robots).toMatch(/^Disallow: \/particle-redesign$/m);
  });
});

describe("security and cache headers (B-3, B-5)", () => {
  type HeaderRule = { source: string; headers: { key: string; value: string }[] };
  const rules = (JSON.parse(readFileSync(resolve(process.cwd(), "vercel.json"), "utf8")) as { headers?: HeaderRule[] })
    .headers ?? [];
  const headersFor = (source: string) =>
    Object.fromEntries((rules.find((rule) => rule.source === source)?.headers ?? []).map((h) => [h.key.toLowerCase(), h.value]));

  it("sends the security headers on every page", () => {
    const all = headersFor("/(.*)");
    expect(all["x-content-type-options"]).toBe("nosniff");
    expect(all["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(all["x-frame-options"]).toBe("DENY");
    expect(all["permissions-policy"]).toMatch(/camera=\(\)/);
    // Enforced, not report-only: a live check found no violations on either site.
    expect(all["content-security-policy-report-only"]).toBeUndefined();
    const csp = all["content-security-policy"];
    expect(csp).toMatch(/default-src 'self'/);
    expect(csp).toMatch(/frame-ancestors 'none'/);
    // The contact form's captcha and delivery must stay allowed.
    expect(csp).toMatch(/script-src[^;]*https:\/\/\*\.hcaptcha\.com/);
    expect(csp).toMatch(/frame-src[^;]*https:\/\/\*\.hcaptcha\.com/);
    expect(csp).toMatch(/connect-src[^;]*https:\/\/api\.web3forms\.com/);
    expect(csp).not.toMatch(/unsafe-eval|googleapis|gstatic/);
    // The unlisted showreels stream from the R2 bucket's public address only.
    expect(csp).toMatch(/media-src 'self' https:\/\/pub-22d65c19309e4ab49c4407143f21de15\.r2\.dev;/);
  });

  it("keeps the unlisted showreel pages out of search", () => {
    expect(headersFor("/reel(/.*)?")["x-robots-tag"]).toBe("noindex, nofollow");
  });

  it("keeps the CV, archive, studies and their images out of search, never the home page", () => {
    const study = [{ type: "query", key: "study" }];
    expect(rules.filter((rule) => rule.source === "/")).toEqual([
      { source: "/", missing: study, headers: [{ key: "Link", value: '<https://howecreative.co.uk/>; rel="canonical"' }] },
      { source: "/", has: study, headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
    ]);
    for (const source of ["/(archive|cv)", "/case-studies/(.*)", "/earlier-work/(.*)"]) {
      expect(headersFor(source)["x-robots-tag"], source).toBe("noindex");
    }
    const blocked = rules.filter((rule) => rule.headers.some((h) => h.key === "X-Robots-Tag")).map((rule) => rule.source);
    expect(blocked.sort()).toEqual(["/", "/(archive|cv)", "/(shell|404).html", "/case-studies/(.*)", "/earlier-work/(.*)", "/reel(/.*)?"]);
  });

  it("caches hashed assets for a year and media for a day", () => {
    expect(headersFor("/assets/(.*)")["cache-control"]).toBe("public, max-age=31536000, immutable");
    for (const folder of ["case-studies", "earlier-work", "portrait", "masthead"]) {
      expect(headersFor(`/${folder}/(.*)`)["cache-control"]).toBe("public, max-age=86400, stale-while-revalidate=604800");
    }
  });
});

describe("content (D-3)", () => {
  it("never gives two different images the same alt", () => {
    const media = (siteContent as unknown as { caseStudies: { projects: { media?: { src: string; alt?: string }[] }[] } })
      .caseStudies.projects.flatMap((project) => project.media ?? []);
    const byAlt = new Map<string, Set<string>>();
    for (const item of media) if (item.alt) byAlt.set(item.alt, (byAlt.get(item.alt) ?? new Set()).add(item.src));
    expect([...byAlt].filter(([, srcs]) => srcs.size > 1).map(([alt]) => alt)).toEqual([]);
  });
});

describe("HTTPS", () => {
  it("keeps browsers on HTTPS for two years, subdomains included", () => {
    const rules = (JSON.parse(readFileSync(resolve(process.cwd(), "vercel.json"), "utf8")) as {
      headers: { source: string; headers: { key: string; value: string }[] }[];
    }).headers;
    const hsts = rules.find((rule) => rule.source === "/(.*)")?.headers.find((h) => h.key === "Strict-Transport-Security");
    expect(hsts?.value).toBe("max-age=63072000; includeSubDomains");
  });
});
