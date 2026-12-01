import { Link } from "react-router";

import { profile, reels } from "../data/site-content.json";
import { mediaUrl } from "../lib/media-url";
import { usePageMeta } from "../lib/usePageMeta";

// Unlisted share pages for the standalone showreels: /reel/<slug>. Nothing on
// the site links here and the pages stay out of search; Stephen sends the
// link to agencies and studios himself. The films are the full-quality
// masters, served from Cloudflare R2 because they are too large to ship
// inside a deployment; the posters are small stills under /reels/.

export type ReelFilm = (typeof reels.films)[number];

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
    <div className="min-h-screen w-full bg-foreground text-background">
      <div className="mx-auto flex min-h-screen max-w-[1104px] flex-col gap-6 px-6 py-6 sm:py-10">
        <header className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <p className="font-[family-name:var(--font-headline)] text-xl font-semibold">{profile.displayName}</p>
          <p className="label-mono text-background/60">{profile.role}</p>
        </header>

        <main className="flex flex-col gap-4 sm:flex-1 sm:justify-center">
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
        </main>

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
};
