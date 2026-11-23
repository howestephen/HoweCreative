import { describe, expect, it } from "vitest";

import { videoRatio } from "./WorkIndex";
import { imageRatio } from "./StudyStory";
import variants from "../data/image-variants.json";

describe("study images keep their own shape", () => {
  it("reads a square image as square and a wide one as wide", () => {
    expect(imageRatio("/case-studies/uncx-video-system/lock-announcement-rise.poster.jpg")).toBe(1);
    expect(imageRatio("/case-studies/uncx-video-system/ethcc-2025.poster.jpg")).toBeCloseTo(16 / 9, 2);
  });

  it("reads a tall page capture as tall", () => {
    const tall = Object.entries(variants).find(([, m]) => m.w / m.h < 0.5)!;
    expect(imageRatio(tall[0])).toBeLessThan(0.5);
  });
});

describe("video shape", () => {
  it("reads each film's shape from its poster", () => {
    const wide = { type: "video" as const, src: "/x.mp4", poster: "/case-studies/uncx-video-system/ethcc-2025.poster.jpg" };
    const square = { type: "video" as const, src: "/y.mp4", poster: "/case-studies/uncx-video-system/lock-announcement-rise.poster.jpg" };
    expect(videoRatio(wide)).toBeCloseTo(16 / 9, 2);
    expect(videoRatio(square)).toBe(1);
  });

  it("falls back to 16:9 without a known poster", () => {
    expect(videoRatio({ type: "video", src: "/z.mp4" })).toBeCloseTo(16 / 9, 5);
  });
});
