import variants from "../data/image-variants.json";

/** Size and pre-generated widths of one image, from scripts/build-thumbs.mjs. */
export type ImageVariants = { w: number; h: number; v: number[] };

const table = variants as Record<string, ImageVariants>;

export function imageVariants(src: string): ImageVariants | undefined {
  const path = src.split(/[?#]/)[0];
  return table[path] ?? table[safeDecode(path)];
}

function safeDecode(value: string) {
  try {
    return decodeURI(value);
  } catch {
    return value;
  }
}

/** URL of the `width`-wide copy of `src` in its sibling `thumbs/` folder. */
export function variantUrl(src: string, width: number) {
  const suffixIndex = src.search(/[?#]/);
  const path = suffixIndex < 0 ? src : src.slice(0, suffixIndex);
  const suffix = suffixIndex < 0 ? "" : src.slice(suffixIndex);
  const slash = path.lastIndexOf("/");
  const dot = path.lastIndexOf(".");
  return `${path.slice(0, slash)}/thumbs/${path.slice(slash + 1, dot)}-${width}.webp${suffix}`;
}

// srcset separates candidates with spaces and commas, so file names that
// contain them must be escaped.
const escapeUrl = (url: string) => encodeURI(safeDecode(url)).replace(/,/g, "%2C");

/** Every copy of `src` as a `srcset`, the original last as the widest. */
export function srcSetFor(src: string): string | undefined {
  const meta = imageVariants(src);
  if (!meta) return undefined;
  return [...meta.v.map((w) => `${escapeUrl(variantUrl(src, w))} ${w}w`), `${escapeUrl(src)} ${meta.w}w`].join(
    ", ",
  );
}

/**
 * A film's poster at the smallest pre-generated width that covers `width`
 * pixels. A `poster` attribute takes one URL, not a `srcset`, so the caller
 * names the widest the poster is drawn; the original is the fallback.
 */
export function posterUrl(poster: string | undefined, width: number): string | undefined {
  if (!poster) return undefined;
  const fit = imageVariants(poster)?.v.find((w) => w >= width);
  return fit ? variantUrl(poster, fit) : poster;
}

/**
 * How an image sits in the site's one tile shape (16:9). Landscape and square
 * images are shown whole; one already close to 16:9 fills the tile, since the
 * crop is a sliver; a tall page capture fills it from the top, so its header
 * shows instead of a thin strip.
 */
export function tileFit(src: string): string {
  const meta = imageVariants(src);
  const ratio = meta ? meta.w / meta.h : 16 / 9;
  if (ratio < 0.9) return "object-cover object-top";
  if (ratio >= 1.55 && ratio <= 2.05) return "object-cover";
  return "object-contain";
}

/**
 * CSS pixels of image width needed to fill a box, given how the image is
 * fitted. `cover` crops, so a wide image in a tall box needs more than the
 * box width; `contain` and the rest never need more than the box.
 */
export function neededWidth(
  box: { width: number; height: number },
  image: { w: number; h: number },
  fit: string,
) {
  const aspect = image.w / image.h;
  if (!box.height) return box.width;
  if (fit === "cover") return Math.max(box.width, box.height * aspect);
  return Math.min(box.width, box.height * aspect);
}
