import { existsSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { OVERLAP, SLOTS, TOTAL_FRAMES, layoutFor, schedule, type Rect, type SlotId } from "./layout";

const ids = Object.keys(SLOTS) as SlotId[];
const overlaps = (a: Rect, b: Rect) => a.x < b.x + b.w - 0.01 && b.x < a.x + a.w - 0.01 && a.y < b.y + b.h - 0.01 && b.y < a.y + a.h - 0.01;

describe("masthead composition layout", () => {
  it("keeps every print at its own shape, inside the frame and clear of the others", () => {
    for (const variant of ["wide", "tall"] as const) {
      const { width, height, rects } = layoutFor(variant);
      for (const id of ids) {
        const rect = rects[id];
        expect(rect.w / rect.h, `${variant} ${id}`).toBeCloseTo(SLOTS[id].aspect, 5);
        expect(rect.x).toBeGreaterThanOrEqual(0);
        expect(rect.y).toBeGreaterThanOrEqual(0);
        expect(rect.x + rect.w).toBeLessThanOrEqual(width + 0.01);
        expect(rect.y + rect.h).toBeLessThanOrEqual(height + 0.01);
        for (const other of ids) if (other !== id) expect(overlaps(rect, rects[other]), `${variant} ${id}/${other}`).toBe(false);
      }
    }
  });

  it("leaves the headline a clear area on wide screens and fills the width on phones", () => {
    const wide = layoutFor("wide");
    expect(wide.copy).not.toBeNull();
    for (const id of ids) expect(overlaps(wide.copy!, wide.rects[id]), id).toBe(false);
    // The rows on the right end exactly on the frame's edge.
    expect(wide.rects.lead.x + wide.rects.lead.w).toBeCloseTo(wide.width, 5);
    expect(wide.rects.posts.x + wide.rects.posts.w).toBeCloseTo(wide.width, 5);
    const tall = layoutFor("tall");
    expect(tall.copy).toBeNull();
    expect(tall.rects.lead.w).toBeCloseTo(tall.width, 5);
    expect(tall.rects.renders.x + tall.rects.renders.w).toBeCloseTo(tall.width, 5);
  });
});

describe("masthead composition timing", () => {
  it("fills one cycle in every slot, so the loop has no seam", () => {
    for (const id of ids) {
      expect(SLOTS[id].prints.reduce((sum, print) => sum + print.frames, 0), id).toBe(TOTAL_FRAMES);
    }
  });

  it("always has a print in place: each frame of the cycle is covered, and a wrapping print is listed for the restart", () => {
    for (const id of ids) {
      const shown = schedule(id);
      for (let frame = 0; frame < TOTAL_FRAMES; frame += 1) {
        expect(shown.some(({ from, frames }) => frame >= from && frame < from + frames), `${id} at ${frame}`).toBe(true);
      }
      const wrapped = shown.filter(({ from }) => from < 0);
      expect(wrapped.length, id).toBe(1);
      // The same print is also listed at its place late in the cycle.
      expect(shown.some(({ print, from }) => print === wrapped[0]!.print && from === wrapped[0]!.from + TOTAL_FRAMES)).toBe(true);
      for (const { frames, print } of shown) expect(frames).toBe(print.frames + OVERLAP);
    }
  });

  it("staggers the slots so no two prints land on the same frame", () => {
    const landings = ids.flatMap((id) => schedule(id).filter(({ from }) => from >= 0).map(({ from }) => from));
    expect(new Set(landings).size).toBe(landings.length);
  });

  it("moves in two slots only, and ships every file under the 5 MB limit", () => {
    const moving = ids.filter((id) => SLOTS[id].prints.some((print) => print.kind !== "still"));
    expect(moving).toEqual(["lead", "loops"]);
    for (const id of ids) {
      for (const print of SLOTS[id].prints) {
        const files = print.kind === "still" ? [`${print.name}.webp`] : [`${print.name}.mp4`, `${print.name}.jpg`];
        for (const name of files) {
          const path = join(process.cwd(), "public/masthead", name);
          expect(existsSync(path), name).toBe(true);
          expect(statSync(path).size, name).toBeLessThan(5 * 1024 * 1024);
        }
      }
    }
  });
});
