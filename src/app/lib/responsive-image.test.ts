import { describe, expect, it } from "vitest";

import { imageVariants, neededWidth, posterUrl, srcSetFor, variantUrl } from "./responsive-image";

describe("responsive images", () => {
  it("lists every copy in the srcset with the original as the widest", () => {
    const srcSet = srcSetFor("/case-studies/uncx-app-concepts/tg-bot-flow.webp");
    expect(srcSet).toBe(
      [480, 960, 1440, 1920, 2560]
        .map((w) => `/case-studies/uncx-app-concepts/thumbs/tg-bot-flow-${w}.webp ${w}w`)
        .concat("/case-studies/uncx-app-concepts/tg-bot-flow.webp 4096w")
        .join(", "),
    );
  });

  it("escapes spaces so srcset candidates parse", () => {
    const srcSet = srcSetFor("/case-studies/solana-diary/diary weekly schedule.webp") ?? "";
    expect(srcSet).toContain("/case-studies/solana-diary/thumbs/diary%20weekly%20schedule-480.webp 480w");
    expect(srcSet.split(", ").every((candidate) => candidate.split(" ").length === 2)).toBe(true);
  });

  it("finds images whose paths arrive URL-encoded", () => {
    expect(imageVariants("/case-studies/solana-diary/diary%20weekly%20schedule.webp")?.w).toBe(3528);
  });

  it("has no srcset for images without variants", () => {
    expect(srcSetFor("/case-studies/uncx-rebrand/uncx-logotype.svg")).toBeUndefined();
  });

  it("names variants beside the original", () => {
    expect(variantUrl("/earlier-work/qtac/homepage.webp", 960)).toBe("/earlier-work/qtac/thumbs/homepage-960.webp");
  });

  it("keeps an image version on every retina candidate", () => {
    const src = "/case-studies/sapien/promo-phones.webp?v=7838be0d";
    expect(imageVariants(src)?.w).toBe(1920);
    expect(variantUrl(src, 960)).toBe("/case-studies/sapien/thumbs/promo-phones-960.webp?v=7838be0d");
    expect(srcSetFor(src)).toBe([
      "/case-studies/sapien/thumbs/promo-phones-480.webp?v=7838be0d 480w",
      "/case-studies/sapien/thumbs/promo-phones-960.webp?v=7838be0d 960w",
      "/case-studies/sapien/thumbs/promo-phones-1440.webp?v=7838be0d 1440w",
      `${src} 1920w`,
    ].join(", "));
  });

  it("serves a film poster as the smallest copy that fills its box", () => {
    const poster = "/case-studies/quiver/advanced.poster.jpg";
    expect(posterUrl(poster, 480)).toBe("/case-studies/quiver/thumbs/advanced.poster-480.webp");
    expect(posterUrl(poster, 700)).toBe("/case-studies/quiver/thumbs/advanced.poster-960.webp");
    expect(posterUrl(poster, 4000)).toBe(poster);
  });

  it("leaves a poster without copies, or no poster, as it is", () => {
    expect(posterUrl("/case-studies/none/missing.poster.jpg", 480)).toBe("/case-studies/none/missing.poster.jpg");
    expect(posterUrl(undefined, 480)).toBeUndefined();
  });

  it("asks for the cropped width when a wide image covers a square", () => {
    expect(neededWidth({ width: 128, height: 128 }, { w: 4000, h: 1000 }, "cover")).toBe(512);
    expect(neededWidth({ width: 400, height: 100 }, { w: 1000, h: 1000 }, "cover")).toBe(400);
  });

  it("never asks for more than the box when the image is contained", () => {
    expect(neededWidth({ width: 400, height: 300 }, { w: 4000, h: 1000 }, "contain")).toBe(400);
    expect(neededWidth({ width: 400, height: 300 }, { w: 1000, h: 1000 }, "contain")).toBe(300);
  });
});
