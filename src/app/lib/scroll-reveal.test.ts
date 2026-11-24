import { describe, expect, it } from "vitest";
import { readingProgress } from "./scroll-reveal";

describe("reading motion", () => {
  it.each([640, 844, 1080])("plays visibly in both directions in a %ipx scrollport", (height) => {
    const sweep = [.95, .78, .59, .40, .2, .40, .59, .78];
    const expected = [0, 0, .5, 1, 1, 1, .5, 0];
    sweep.forEach((position, index) => {
      expect(readingProgress(position * height, height)).toBeCloseTo(expected[index] ?? -1);
    });
    expect(readingProgress(0, 0)).toBe(1);
  });
});
