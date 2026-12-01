// Films are too large to ship inside a deployment (no file over 5 MB under
// public/), so every video lives in the Cloudflare R2 bucket
// `howe-creative-media` under the path it would have under public/, for
// example /case-studies/quiver/basic.mp4. Content keeps those site paths; this
// turns them into the address the browser plays. Posters and captions stay in
// the deployment. Images have their own helpers in responsive-image.ts.

export const MEDIA_ORIGIN = "https://pub-22d65c19309e4ab49c4407143f21de15.r2.dev";

const VIDEO = /^\/[^?#]+\.(mp4|webm)([?#].*)?$/i;

/** The R2 address for a site video path; anything else is returned unchanged. */
export const mediaUrl = (src: string): string => (VIDEO.test(src) ? `${MEDIA_ORIGIN}${src}` : src);
