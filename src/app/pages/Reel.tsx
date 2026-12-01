import { useState, type ReactNode } from "react";
import { Link } from "react-router";

import { profile, reels } from "../data/site-content.json";
import { mediaUrl } from "../lib/media-url";
import { ORIGIN, usePageMeta } from "../lib/usePageMeta";

// Unlisted share pages for the standalone showreels: /reel/<slug>, plus a
// list of them at /reel for Stephen to copy links from. Nothing on the site
// links here and the pages stay out of search; Stephen sends the links to
// agencies and studios himself. The films are the full-quality masters in R2
// (media-url.ts); the posters are small stills under /reels/.

export type ReelFilm = (typeof reels.films)[number];

const shareLink = (film: ReelFilm) => `${ORIGIN}/reel/${film.slug}`;

/** The dark frame both kinds of reel page share: name, content, actions. */
const ReelFrame = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen w-full bg-foreground text-background">
    <div className="mx-auto flex min-h-screen max-w-[1104px] flex-col gap-6 px-6 py-6 sm:py-10">
      <header className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <p className="font-[family-name:var(--font-headline)] text-xl font-semibold">{profile.displayName}</p>
        <p className="label-mono text-background/60">{profile.role}</p>
      </header>

      <main className="flex flex-col gap-4 sm:flex-1 sm:justify-center">{children}</main>

      <nav className="flex flex-wrap gap-3">
        <Link to="/#contact" className="action-primary">
          {reels.contact}
        </Link>
        <Link to="/" className="action-secondary">
          {reels.back}
        </Link>
      </nav>
    </div>
  </div>
);

/** One route per film (see routes.ts), so an unknown /reel/ link falls through
 *  to the site's ordinary not-found page. */
export const Reel = ({ film }: { film: ReelFilm }) => {
  usePageMeta({
    title: `${film.title} · ${profile.displayName}`,
    description: reels.description,
    path: `/reel/${film.slug}`,
    noIndex: true,
  });

  return (
    <ReelFrame>
      <video
        key={film.slug}
        className="aspect-video w-full rounded-panel border border-background/15 bg-black"
        src={mediaUrl(`/reels/${film.slug}.mp4`)}
        poster={`/reels/${film.slug}.webp`}
        controls
        playsInline
        preload="metadata"
      />
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h1 className="text-2xl sm:text-3xl">{film.title}</h1>
        <p className="label-mono text-background/60">{film.length}</p>
      </div>
    </ReelFrame>
  );
};

const CopyLink = ({ link }: { link: string }) => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard refused (an insecure origin or a denied permission); the
      // link stays on screen to select by hand.
    }
  };
  return (
    <button type="button" onClick={copy} className="label-mono shrink-0 text-background/60 underline underline-offset-4 hover:text-background">
      <span aria-live="polite">{copied ? reels.index.copied : reels.index.copy}</span>
    </button>
  );
};

/** /reel: every showreel with its title, length and share link. */
export const ReelIndex = () => {
  usePageMeta({
    title: `${reels.index.title} · ${profile.displayName}`,
    description: reels.description,
    path: "/reel",
    noIndex: true,
  });

  return (
    <ReelFrame>
      <h1 className="text-2xl sm:text-3xl">{reels.index.title}</h1>
      <ul className="divide-y divide-background/15 border-y border-background/15">
        {reels.films.map((film) => (
          <li key={film.slug} className="grid grid-cols-[96px_1fr] items-center gap-x-4 gap-y-1 py-4 sm:grid-cols-[160px_1fr]">
            <Link to={`/reel/${film.slug}`} className="row-span-2" tabIndex={-1} aria-hidden="true">
              <img src={`/reels/${film.slug}.webp`} alt="" className="aspect-video w-full rounded-panel border border-background/15 object-cover" />
            </Link>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <Link to={`/reel/${film.slug}`} className="font-[family-name:var(--font-headline)] text-lg hover:underline sm:text-xl">
                {film.title}
              </Link>
              <span className="label-mono text-background/60">{film.length}</span>
            </div>
            <div className="flex min-w-0 flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <a href={shareLink(film)} className="min-w-0 break-all font-mono text-sm text-background/80 underline underline-offset-4 hover:text-background">
                {shareLink(film)}
              </a>
              <CopyLink link={shareLink(film)} />
            </div>
          </li>
        ))}
      </ul>
    </ReelFrame>
  );
};
