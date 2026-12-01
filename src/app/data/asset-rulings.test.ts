import { describe, expect, it } from "vitest";

import { archive } from "./site-content.json";
import { portfolioProjects } from "./portfolio";

const earlierWork = archive.entries;

const study = (slug: string) => {
  const project = portfolioProjects.find((item) => item.slug === slug);
  if (!project) throw new Error(`missing study: ${slug}`);
  return project;
};
const everything = JSON.stringify([portfolioProjects, earlierWork]);

describe("owner rulings on which work is shown", () => {
  it("never shows the bought-template rebrand launch film", () => {
    expect(everything).not.toContain("brand-launch-video");
  });

  it("presents Sapien as its own brand and names it as a UNCX partner", () => {
    const sapien = study("sapien");
    expect(sapien.client).toBe("Sapien, a UNCX partner");
    const films = sapien.media?.filter((item) => item.type === "video") ?? [];
    expect(films.slice(0, 2).map(({ src, poster }) => [src, poster])).toEqual([
      ["/case-studies/sapien/launch-video.mp4", "/case-studies/sapien/launch-video.poster.jpg"],
      ["/case-studies/sapien/promo.mp4", "/case-studies/sapien/promo.poster.jpg"],
    ]);
    expect(new Set(films.map(({ src }) => src)).size).toBe(films.length);
  });

  it("shows only the blackjack films from Switch Studios, and no stills from its design folder", () => {
    const media = study("switch-studios").media ?? [];
    expect(media.filter((item) => item.type === "video").length).toBeGreaterThan(1);
    for (const item of media) {
      expect(item.src.toLowerCase(), item.src).not.toContain("baccarat");
      if (item.type === "video") expect(item.src, item.src).toMatch(/blackjack/);
    }
    expect(JSON.stringify(study("switch-studios"))).toContain("the studio's lead artist, who designed the logos");
  });

  it("credits the Tombland logo and music to the artist and the footage as licensed stock", () => {
    const text = JSON.stringify(study("tombland"));
    expect(text).toContain("The Tombland logo and the music are the artist's own");
    expect(text).toContain("licensed stock footage");
  });

  it("shows StreAMM as still logos only, never a film", () => {
    const streamm = earlierWork.find((entry) => entry.slug === "streamm");
    expect(streamm?.media.length).toBeGreaterThan(0);
    expect(streamm?.media.every((item) => item.type === "image")).toBe(true);
    expect(everything.toLowerCase().match(/streamm[^"]*\.mp4/)).toBeNull();
  });

  it("uses only the four allowed Blockchains Explained films", () => {
    const films = (study("uncx-academy").media ?? [])
      .map((item) => item.src)
      .filter((src) => src.includes("blockchains-explained") && src.endsWith(".mp4"));
    expect(films.sort()).toEqual([
      "/case-studies/uncx-academy/blockchains-explained-avalanche.mp4",
      "/case-studies/uncx-academy/blockchains-explained-base.mp4",
      "/case-studies/uncx-academy/blockchains-explained-bnb-chain.mp4",
      "/case-studies/uncx-academy/blockchains-explained-ethereum.mp4",
    ]);
  });
});
