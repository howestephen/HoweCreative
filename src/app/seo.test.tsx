import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { cleanup, render } from "@testing-library/react";
import { createMemoryRouter, RouterProvider, type RouteObject } from "react-router";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { portfolioProjects, selectedProjects } from "./data/portfolio";
import { archive, cv, metadata } from "./data/site-content.json";
import { withMarkup, withPageMeta } from "./lib/page-html";
import { prerenderPages } from "./prerender";
import { ContactFoot } from "./concept/ContactFoot";
import { WorkIndex } from "./concept/WorkIndex";
import { Archive } from "./pages/Archive";
import { CV } from "./pages/CV";

const root = resolve(__dirname, "../..");
const read = (file: string) => readFileSync(resolve(root, file), "utf8");
const ORIGIN = "https://howecreative.co.uk";
// En dash and em dash, built from code points so this file holds neither.
const DASHES = new RegExp(`[${String.fromCharCode(0x2013)}${String.fromCharCode(0x2014)}]`);

const routes: RouteObject[] = [
  { path: "/", Component: WorkIndex },
  { path: "/archive", Component: Archive },
  { path: "/cv", Component: CV },
];

function renderAt(url: string) {
  render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: [url] })} />);
}

const meta = (selector: string) =>
  document.head.querySelector<HTMLMetaElement | HTMLLinkElement>(selector);
const canonical = () => meta('link[rel="canonical"]')?.getAttribute("href");
const description = () => meta('meta[name="description"]')?.getAttribute("content");

describe("static files (WP-7)", () => {
  it("serves a robots.txt that names the sitemap and keeps the redesign out", () => {
    const robots = read("public/robots.txt");
    expect(robots).toMatch(/^Sitemap: https:\/\/howecreative\.co\.uk\/sitemap\.xml$/m);
    expect(robots).toMatch(/^Disallow: \/particle-redesign$/m);
    expect(robots).toMatch(/^Allow: \/$/m);
  });

  it("serves a sitemap listing only the home page", () => {
    const locs = [...read("public/sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    expect(locs).toEqual([`${ORIGIN}/`]);
  });

  it("links the touch icon, a PNG favicon and the manifest from index.html", () => {
    const html = read("index.html");
    expect(html).toMatch(/rel="apple-touch-icon"[^>]*href="\/apple-touch-icon\.png"/);
    expect(html).toMatch(/rel="icon"[^>]*href="\/favicon-32\.png"/);
    expect(html).toMatch(/rel="manifest"[^>]*href="\/site\.webmanifest"/);
    for (const file of ["apple-touch-icon.png", "favicon-32.png", "site.webmanifest"]) {
      expect(existsSync(resolve(root, "public", file)), file).toBe(true);
    }
  });

  it("drops trailing slashes in vercel.json", () => {
    expect(JSON.parse(read("vercel.json")).trailingSlash).toBe(false);
  });
});

describe("pages written at build time", () => {
  const parse = (html: string) => new DOMParser().parseFromString(html, "text/html");
  const pages = prerenderPages(read("index.html"));
  const page = async (file: string) => {
    const html = (await pages)[file];
    if (html === undefined) throw new Error(`${file} was not written`);
    return { html, doc: parse(html) };
  };

  it("puts the home page's words in the HTML, with no canonical for studies to inherit", async () => {
    const { doc } = await page("index.html");
    expect(doc.querySelector("#root")?.getAttribute("data-prerendered")).toBe("/");
    expect(doc.querySelector("h1")?.textContent).toBe("I turn complex briefs into creative work.");
    expect(doc.querySelectorAll("[data-work-card]")).toHaveLength(selectedProjects.length);
    expect(doc.querySelector("#work")?.hasAttribute("data-nosnippet")).toBe(true);
    expect(doc.querySelector('link[rel="canonical"]')).toBeNull();
    expect(doc.querySelector("header")?.getAttribute("data-surface")).toBe("reel");
  });

  it("gives the archive its words and its own details", async () => {
    const { doc } = await page("archive.html");
    expect(doc.querySelector("header")?.hasAttribute("data-surface")).toBe(false);
    expect(doc.querySelector("#root")?.getAttribute("data-prerendered")).toBe("/archive");
    expect(doc.querySelectorAll("details")).toHaveLength(archive.entries.length);
    expect(doc.title).toBe(archive.title);
    expect(doc.querySelector('link[rel="canonical"]')?.getAttribute("href")).toBe(`${ORIGIN}/archive`);
    for (const selector of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) {
      expect(doc.querySelector(selector)?.getAttribute("content"), selector).toBe(archive.description);
    }
  });

  it("gives the CV its own details but keeps its text and email address out of the HTML", async () => {
    const { html, doc } = await page("cv.html");
    expect(doc.title).toBe(cv.title);
    expect(doc.querySelector('link[rel="canonical"]')?.getAttribute("href")).toBe(`${ORIGIN}/cv`);
    expect(doc.querySelector("#root")?.childNodes).toHaveLength(0);
    expect(html).not.toMatch(/mailto:|@howecreative/);
  });

  it.each(["index.html", "archive.html"])("locks the contact form in %s until its script runs", async (file) => {
    const { doc } = await page(file);
    expect(doc.querySelector("form")?.hasAttribute("inert")).toBe(true);
    render(<ContactFoot />);
    expect(document.querySelector("form")?.hasAttribute("inert")).toBe(false);
    cleanup();
  });

  it.each(["shell.html", "404.html"])("leaves %s empty for the browser to fill", async (file) => {
    const { doc } = await page(file);
    expect(doc.querySelector("#root")?.childNodes).toHaveLength(0);
    expect(doc.querySelector('link[rel="canonical"]')).toBeNull();
  });

  it("escapes details and fails the build when the template has changed shape", () => {
    const details = { title: 'A & "B" <c>', description: "$& text", path: "/x" };
    const doc = parse(withPageMeta(read("index.html"), details));
    expect(doc.title).toBe(details.title);
    expect(doc.querySelector('meta[name="description"]')?.getAttribute("content")).toBe(details.description);
    expect(() => withPageMeta("<html></html>", details)).toThrow(/nothing matching/);
    expect(() => withMarkup("<html></html>", "/", "")).toThrow(/nothing matching/);
  });
});

describe("per-route metadata (WP-7)", () => {
  beforeEach(() => {
    document.title = "Home title";
  });
  afterEach(() => {
    cleanup();
  });

  it("titles an open study and points its canonical at the study URL", () => {
    renderAt("/?study=quiver");
    expect(document.title).toContain("Quiver");
    expect(canonical()).toBe(`${ORIGIN}/?study=quiver`);
    expect(meta('meta[property="og:url"]')?.getAttribute("content")).toBe(`${ORIGIN}/?study=quiver`);
    expect(meta('meta[property="og:title"]')?.getAttribute("content")).toContain("Quiver");
    expect(description()).toBeTruthy();
  });

  it.each(["badger-club", "noticia-lingo", "uncx-menu"])("keeps %s off the home page", (slug) => {
    expect(selectedProjects.some((project) => project.slug === slug)).toBe(false);
  });

  it("gives the home page its own details and leaves it open to search", () => {
    renderAt("/");
    expect(document.title).toBe(metadata.title);
    expect(description()).toBe(metadata.description);
    expect(canonical()).toBe(`${ORIGIN}/`);
    expect(meta('meta[property="og:title"]')?.getAttribute("content")).toBe(metadata.socialTitle);
    expect(meta('meta[name="robots"]')).toBeNull();
  });

  it.each(portfolioProjects.map((project) => project.slug))("keeps the %s study available by link and out of search", (slug) => {
    renderAt(`/?study=${slug}`);
    expect(canonical()).toBe(`${ORIGIN}/?study=${slug}`);
    expect(meta('meta[name="robots"]')?.getAttribute("content")).toBe("noindex");
    cleanup();
    expect(meta('meta[name="robots"]')).toBeNull();
  });

  it.each(["/archive", "/cv"])("keeps %s out of search, and lifts that on leaving", (path) => {
    renderAt(path);
    expect(meta('meta[name="robots"]')?.getAttribute("content")).toBe("noindex");
    cleanup();
    expect(meta('meta[name="robots"]')).toBeNull();
  });

  it("gives every study its own title", () => {
    for (const project of portfolioProjects) {
      renderAt(`/?study=${project.slug}`);
      expect(document.title, project.slug).toContain(project.title);
      expect(canonical(), project.slug).toBe(`${ORIGIN}/?study=${project.slug}`);
      cleanup();
    }
  });

  it("restores the home metadata when the study closes", () => {
    renderAt("/?study=quiver");
    cleanup();
    expect(document.title).toBe("Home title");
    expect(canonical() ?? "").not.toContain("study=");
  });

  it("sets the archive's title, description and canonical", () => {
    renderAt("/archive");
    expect(document.title).toBe("Work archive - Stephen Howe");
    expect(canonical()).toBe(`${ORIGIN}/archive`);
    expect(description()).toBeTruthy();
  });

  it("sets the CV's description and canonical, without contact details", () => {
    renderAt("/cv");
    expect(document.title).toBe("Stephen Howe - CV");
    expect(canonical()).toBe(`${ORIGIN}/cv`);
    expect(description()).toBeTruthy();
    const all = [...document.head.querySelectorAll("meta, link")].map((n) => n.outerHTML).join("\n");
    expect(all).not.toMatch(/@|mailto:|\+?\d[\d\s]{9,}/);
  });

  it("uses no em or en dashes in metadata", () => {
    for (const url of ["/archive", "/cv", ...portfolioProjects.map((p) => `/?study=${p.slug}`)]) {
      renderAt(url);
      const all = document.title + [...document.head.querySelectorAll("meta, link")].map((n) => n.outerHTML).join("");
      expect(all, url).not.toMatch(DASHES);
      cleanup();
    }
  });
});
