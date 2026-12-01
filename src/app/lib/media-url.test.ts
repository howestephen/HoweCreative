import { readdirSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import { describe, expect, it } from "vitest";

import siteContent from "../data/site-content.json";
import { MEDIA_ORIGIN, mediaUrl } from "./media-url";

const root = resolve(__dirname, "../../..");

describe("mediaUrl", () => {
  it("sends site video paths to R2 under the same path", () => {
    expect(mediaUrl("/case-studies/quiver/basic.mp4")).toBe(`${MEDIA_ORIGIN}/case-studies/quiver/basic.mp4`);
    expect(mediaUrl("/masthead/reel-hero-wide.mp4?v=2")).toBe(`${MEDIA_ORIGIN}/masthead/reel-hero-wide.mp4?v=2`);
    expect(mediaUrl("/reels/short.webm")).toBe(`${MEDIA_ORIGIN}/reels/short.webm`);
  });

  it("leaves images, captions, outside addresses and relative paths alone", () => {
    for (const src of [
      "/masthead/reel-hero-wide.jpg?v=2",
      "/case-studies/quiver/basic.poster.jpg",
      "/captions/film.vtt",
      "https://www.youtube.com/watch?v=abc",
      "case-studies/quiver/basic.mp4",
      "/mp4-notes.txt",
    ])
      expect(mediaUrl(src), src).toBe(src);
  });
});

describe("films live in R2, not the deployment", () => {
  it("ships no video file under public/", () => {
    const videos: string[] = [];
    const walk = (dir: string) => {
      for (const name of readdirSync(dir)) {
        const path = join(dir, name);
        if (statSync(path).isDirectory()) walk(path);
        else if (/\.(mp4|webm|mov|m4v)$/i.test(name)) videos.push(path);
      }
    };
    walk(join(root, "public"));
    expect(videos).toEqual([]);
  });

  it("resolves every film in the content to R2", () => {
    const films = JSON.stringify(siteContent).match(/"\/[^"]+\.(mp4|webm)"/g) ?? [];
    expect(films.length).toBeGreaterThan(90);
    for (const quoted of films) expect(mediaUrl(JSON.parse(quoted) as string)).toMatch(/^https:\/\/pub-[0-9a-f]+\.r2\.dev\//);
  });
});
