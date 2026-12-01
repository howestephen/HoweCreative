import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { fireEvent, render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { afterEach, describe, expect, it, vi } from "vitest";

import { AppErrorBoundary } from "../components/AppErrorBoundary";
import { reels } from "../data/site-content.json";
import { Reel, ReelIndex } from "./Reel";

const root = resolve(__dirname, "../../..");

// Mirrors routes.ts: one route per film, so unknown slugs match nothing.
function renderReel(slug: string | null) {
  const router = createMemoryRouter(
    [
      { path: "/", Component: () => <p>home</p>, ErrorBoundary: AppErrorBoundary },
      { path: "/reel", Component: ReelIndex, ErrorBoundary: AppErrorBoundary },
      ...reels.films.map((film) => ({
        path: `/reel/${film.slug}`,
        Component: () => <Reel film={film} />,
        ErrorBoundary: AppErrorBoundary,
      })),
    ],
    { initialEntries: [slug === null ? "/reel" : `/reel/${slug}`] },
  );
  render(<RouterProvider router={router} />);
}

afterEach(() => vi.restoreAllMocks());

describe("unlisted showreel pages", () => {
  it.each(reels.films.map((film) => [film.slug, film] as const))("plays the %s reel from R2", async (slug, film) => {
    renderReel(slug);
    expect(await screen.findByRole("heading", { level: 1, name: film.title })).toBeInTheDocument();
    const video = document.querySelector("video")!;
    expect(video.getAttribute("src")).toBe(`https://pub-22d65c19309e4ab49c4407143f21de15.r2.dev/reels/${slug}.mp4`);
    expect(video).toHaveAttribute("controls");
    expect(video).toHaveAttribute("preload", "metadata");
    expect(video.getAttribute("poster")).toBe(`/reels/${slug}.webp`);
    expect(document.head.querySelector('meta[name="robots"]')).toHaveAttribute("content", "noindex");
  });

  it("offers contact and the portfolio", async () => {
    renderReel("showreel");
    expect(await screen.findByRole("link", { name: reels.contact })).toHaveAttribute("href", "/#contact");
    expect(screen.getByRole("link", { name: reels.back })).toHaveAttribute("href", "/");
  });

  it("answers an unknown reel with a not-found page that stays out of search", async () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    vi.spyOn(console, "warn").mockImplementation(() => undefined);
    renderReel("nope");
    expect(await screen.findByRole("link", { name: "Back to the portfolio" })).toHaveAttribute("href", "/");
    expect(document.querySelector("video")).toBeNull();
    expect(document.head.querySelector('meta[name="robots"]')).toHaveAttribute("content", "noindex");
  });

  it("lists every reel at /reel with its title, length and live share link", async () => {
    renderReel(null);
    expect(await screen.findByRole("heading", { level: 1, name: reels.index.title })).toBeInTheDocument();
    for (const film of reels.films) {
      expect(screen.getByRole("link", { name: film.title })).toHaveAttribute("href", `/reel/${film.slug}`);
      const share = `https://howecreative.co.uk/reel/${film.slug}`;
      expect(screen.getByRole("link", { name: share })).toHaveAttribute("href", share);
      expect(screen.getByText(film.length)).toBeInTheDocument();
    }
    expect(document.querySelector("video")).toBeNull();
    expect(document.head.querySelector('meta[name="robots"]')).toHaveAttribute("content", "noindex");
  });

  it("copies a reel's share link", async () => {
    const writeText = vi.fn(() => Promise.resolve());
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });
    renderReel(null);
    const buttons = await screen.findAllByRole("button", { name: reels.index.copy });
    expect(buttons).toHaveLength(reels.films.length);
    fireEvent.click(buttons[1]);
    expect(writeText).toHaveBeenCalledWith(`https://howecreative.co.uk/reel/${reels.films[1].slug}`);
    expect(await screen.findByRole("button", { name: reels.index.copied })).toBeInTheDocument();
  });

  it("has a small poster for every reel", () => {
    for (const film of reels.films) {
      const poster = join(root, "public/reels", `${film.slug}.webp`);
      expect(existsSync(poster), film.slug).toBe(true);
      expect(statSync(poster).size, film.slug).toBeLessThan(100_000);
    }
  });

  it("is linked from nowhere on the site", () => {
    const sources: string[] = [];
    const walk = (dir: string) => {
      for (const name of readdirSync(dir)) {
        const path = join(dir, name);
        if (statSync(path).isDirectory()) walk(path);
        else if (/\.(tsx?|json|html)$/.test(name) && !/\.test\.tsx?$/.test(name)) sources.push(path);
      }
    };
    walk(join(root, "src"));
    const linking = sources.filter((path) => {
      if (path.endsWith(join("app", "routes.ts")) || path.endsWith(join("pages", "Reel.tsx"))) return false;
      return /["'`]\/reel\//.test(readFileSync(path, "utf8"));
    });
    expect(linking).toEqual([]);
    expect(readFileSync(join(root, "public/sitemap.xml"), "utf8")).not.toMatch(/\/reel\//);
  });
});
