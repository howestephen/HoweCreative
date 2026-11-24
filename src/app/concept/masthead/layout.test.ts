import { statSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { BANK_START, FILM_START, PHONE_RESTING_FRAME, RESTING_FRAME, TOTAL_FRAMES, copyPose, films, layoutFor, uncxPose } from "./layout";

const visibleAt = (frame: number, variant: "wide" | "tall") =>
  films.filter((_, index) => uncxPose(frame, index, variant).opacity > 0.98);

describe("masthead choreography", () => {
  it("builds two recognisable films into a full wall that clears for Quiver", () => {
    expect(visibleAt(32, "wide")).toHaveLength(2);
    expect(visibleAt(73, "wide")).toHaveLength(8);
    expect(visibleAt(RESTING_FRAME, "wide")).toHaveLength(49);
    expect(visibleAt(FILM_START + 8, "wide")).toHaveLength(0);
    expect(uncxPose(32, 0, "wide").width).toBeGreaterThan(uncxPose(RESTING_FRAME, 0, "wide").width);
  });

  it("bounds the settled pictures and leaves space for the wide headline", () => {
    const { width, height } = layoutFor("wide");
    const rects = films.map((film, index) => {
      const { x, y, width: w } = uncxPose(RESTING_FRAME, index, "wide");
      return { x, y, w, h: w * film.height / film.width };
    });
    rects.forEach(({ x, y, w, h }, index) => {
      expect(x).toBeGreaterThanOrEqual(0);
      expect(y).toBeGreaterThanOrEqual(0);
      expect(x + w).toBeLessThanOrEqual(width);
      expect(y + h).toBeLessThanOrEqual(height);
      expect(x >= 548 || y >= 400).toBe(true);
      rects.slice(index + 1).forEach((other) => {
        expect(x < other.x + other.w && x + w > other.x && y < other.y + other.h && y + h > other.y).toBe(false);
      });
    });
  });

  it("shows every phone film in a smaller group while preserving a populated resting frame", () => {
    expect(visibleAt(PHONE_RESTING_FRAME, "tall")).toHaveLength(13);
    for (const [index] of films.entries()) {
      const frames = Array.from({ length: FILM_START - BANK_START }, (_, i) => BANK_START + i);
      expect(frames.some((frame) => uncxPose(frame, index, "tall").opacity > 0.98), `film ${index}`).toBe(true);
    }
    expect(visibleAt(FILM_START + 8, "tall")).toHaveLength(0);
  });

  it("moves the headline with both edits and settles all four lines in their reading positions", () => {
    expect(copyPose(4, 2, "wide").opacity).toBeLessThan(copyPose(12, 0, "wide").opacity);
    expect(copyPose(111, 2, "wide").x).toBeGreaterThan(copyPose(111, 2, "tall").x);
    expect(copyPose(239, 2, "wide").rotate).toBeGreaterThan(0);
    for (let line = 0; line < 4; line += 1) {
      expect(copyPose(TOTAL_FRAMES - 1, line, "wide")).toEqual({ x: 0, y: 0, rotate: 0, opacity: 1 });
    }
  });

  it("keeps all 49 films in one lightweight atlas", () => {
    expect(films).toHaveLength(49);
    expect(new Set(films.map(({ x, y }) => `${x},${y}`)).size).toBe(49);
    for (const film of films) {
      expect(film.x + film.width).toBeLessThanOrEqual(1360);
      expect(film.y + film.height).toBeLessThanOrEqual(762);
    }
    expect(statSync("public/masthead/uncx-film-atlas.webp").size).toBeLessThan(175_000);
  });
});
