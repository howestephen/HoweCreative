import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigationType } from "react-router";
import { ArrowUpRight, Plus } from "lucide-react";

import earlierWork from "../data/earlier-work.json";
import { portfolioProjects, type ProjectMediaItem } from "../data/portfolio";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Lightbox } from "../concept/WorkIndex";
import { ContactFoot } from "../concept/ContactFoot";
import { posterUrl } from "../lib/responsive-image";
import { imageRatio } from "../concept/StudyStory";
import { usePageMeta } from "../lib/usePageMeta";

// A discipline line per study, so the index reads across practices.
const DISCIPLINES: Record<string, string> = {
  quiver: "Creative direction / Film and motion / AI production",
  "solana-diary": "Brand systems / Code and systems / AI production",
  "uncx-menu": "Product design / Brand systems",
  "uncx-rebrand": "Creative direction / Brand systems",
  "badger-club": "Product design / Code and systems",
  "uncx-video-system": "Film and motion / Brand systems",
  "uncx-academy": "Product design / Film and motion",
  "noticia-lingo": "Product design / Code and systems",
  "uncx-app-concepts": "Product design / Prototyping",
  sapien: "Creative direction / Film and motion / AI production",
  tombland: "Creative direction / Film and motion",
  "switch-studios": "Film and motion / Brand systems",
};

const PROFILE = [
  ["Direct the idea", "Turn an open brief into a visual language, a narrative and a clear standard for the work."],
  ["Prototype the experience", "Use Figma, motion and interactive code to make decisions tangible before a full build."],
  ["Build the system", "Connect interfaces, data, APIs and reusable components so the idea can operate repeatedly."],
  ["Finish the output", "Produce the film, graphics, sound and final interaction with the craft needed to publish it."],
] as const;

type Viewer = { title: string; images: ProjectMediaItem[]; index: number } | null;

const eyebrow = "label-mono";

/** An earlier-work entry as stored. An image marked `aside` sits in the side
 *  column; `density: "dense"` sets a long run of stills smaller. */
type EarlierMedia = ProjectMediaItem & { aside?: boolean };
type EarlierEntry = {
  slug: string;
  title: string;
  era: string;
  disciplines: string;
  summary: string;
  credit: string;
  density?: "dense";
  media: EarlierMedia[];
};

function Film({ video, title, className = "" }: { video: ProjectMediaItem; title: string; className?: string }) {
  return (
    <video
      src={video.src}
      poster={posterUrl(video.poster, 480)}
      controls
      playsInline
      preload="none"
      aria-label={video.alt ?? title}
      className={`aspect-video w-full border border-border bg-black object-contain ${className}`}
    />
  );
}

function Still({
  media,
  title,
  onOpen,
  className = "",
}: {
  media: ProjectMediaItem;
  title: string;
  onOpen: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`View larger: ${media.alt ?? title}`}
      style={{ aspectRatio: String(Math.max(0.5, imageRatio(media.src))) }}
      className={`group/thumb mb-2 block w-full break-inside-avoid overflow-hidden border border-border bg-foreground transition-colors hover:border-accent ${className}`}
    >
      <ImageWithFallback
        src={media.src}
        alt={media.alt ?? title}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover object-top transition-opacity group-hover/thumb:opacity-85"
      />
    </button>
  );
}

/**
 * A row's media, organised rather than poured in. Films and stills sit side
 * by side: the films in a grid on the left, the stills in a column on the
 * right. An entry of stills alone keeps them in columns at their own shapes,
 * with any `aside` pieces (a brand's flat logos beside its 3D renders) in the
 * side column. A long run of stills can be set dense, five or six to a row.
 */
function MediaGrid({
  title,
  videos = [],
  images,
  dense = false,
  onOpen,
}: {
  title: string;
  videos?: ProjectMediaItem[];
  images: EarlierMedia[];
  dense?: boolean;
  onOpen: (index: number) => void;
}) {
  // Films and stills sit side by side only when the films can fill their
  // side: three or more films. With fewer, the films lead and the stills
  // follow across the full width, so neither side is left half empty.
  const filmSplit = videos.length >= 3 && images.length > 0;
  const aside = filmSplit ? images : videos.length > 0 ? [] : images.filter((m) => m.aside);
  const main = filmSplit ? [] : images.filter((m) => videos.length > 0 || !m.aside);
  const openOf = (media: ProjectMediaItem) => () => onOpen(images.indexOf(media));
  const split = aside.length > 0 && (videos.length > 0 || main.length > 0);
  // A brand's flat logos beside its renders take a quarter; stills beside
  // films take a third.
  const columns = filmSplit ? "lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]" : "lg:grid-cols-[minmax(0,3fr)_minmax(0,1fr)]";

  return (
    <div
      data-testid="media-grid"
      className={split ? `grid gap-2 lg:items-start ${columns}` : "space-y-2"}
    >
      {images.length === 0 && (
        // Films alone keep a steady size: three to a row.
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((video) => (
            <Film key={video.src} video={video} title={title} />
          ))}
        </div>
      )}
      {filmSplit && (
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {videos.map((video) => (
            <Film key={video.src} video={video} title={title} />
          ))}
        </div>
      )}
      {(main.length > 0 || (!filmSplit && videos.length > 0 && images.length > 0)) && (
        // One or two films join the stills in the same columns, so a lone
        // film never sits in a row of its own beside empty space.
        <div
          className={
            dense
              ? "columns-3 gap-2 sm:columns-5 lg:columns-6"
              : `columns-2 gap-2 sm:columns-3 ${split ? "" : "lg:columns-4"}`
          }
        >
          {!filmSplit &&
            videos.map((video) => <Film key={video.src} video={video} title={title} className="mb-2 break-inside-avoid" />)}
          {main.map((media) => (
            <Still key={media.src} media={media} title={title} onOpen={openOf(media)} />
          ))}
        </div>
      )}
      {aside.length > 0 && (
        // One column: wide banners and logos read better stacked at full width.
        <div>
          {aside.map((media) => (
            <Still key={media.src} media={media} title={title} onOpen={openOf(media)} />
          ))}
        </div>
      )}
    </div>
  );
}

/** Newest first: by the year a study ended, then the year it began. */
export function byDate<T extends { year: string }>(items: readonly T[]): T[] {
  const span = (year: string) => {
    const found = year.match(/\d{4}/g)?.map(Number) ?? [0];
    return { end: Math.max(...found), start: Math.min(...found) };
  };
  return [...items].sort((a, b) => {
    const x = span(a.year);
    const y = span(b.year);
    return y.end - x.end || y.start - x.start;
  });
}

function Row({ year, title, disciplines, children }: { year: string; title: string; disciplines: string; children: React.ReactNode }) {
  return (
    <details className="group/row border-t border-border last:border-b">
      <summary className="group/summary grid cursor-pointer list-none grid-cols-[4.5rem_minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-1 py-5 sm:grid-cols-[6rem_minmax(0,1fr)_minmax(0,1.2fr)_auto] [&::-webkit-details-marker]:hidden">
        <span className={`${eyebrow} text-muted-foreground`}>{year}</span>
        <h3 className="text-lg leading-snug text-foreground transition-colors group-hover/summary:text-accent sm:text-xl">{title}</h3>
        <span className="col-start-2 text-sm text-muted-foreground sm:col-start-auto">{disciplines}</span>
        <Plus
          aria-hidden="true"
          className="col-start-3 row-start-1 h-4 w-4 text-muted-foreground transition-transform group-open/row:rotate-45 sm:col-start-4"
        />
      </summary>
      {/* The words run along the top; everything to look at sits beneath them. */}
      <div className="grid gap-6 pb-8 sm:pl-[7rem]">{children}</div>
    </details>
  );
}

export function Archive() {
  const [viewer, setViewer] = useState<Viewer>(null);
  // The thumbnail that opened the viewer, so focus returns to it on close.
  const opener = useRef<HTMLElement | null>(null);
  const open = useCallback((title: string, images: ProjectMediaItem[], index: number) => {
    opener.current = document.activeElement as HTMLElement | null;
    setViewer({ title, images, index });
  }, []);

  // Back and Forward (POP) restore the position the visitor left; only a fresh
  // visit starts at the top.
  const navigationType = useNavigationType();
  useEffect(() => {
    if (navigationType !== "POP") window.scrollTo(0, 0);
  }, [navigationType]);

  usePageMeta({
    title: "Work archive - Stephen Howe",
    description:
      "The full archive has every project in one index, with earlier work from 2009 and its original credits.",
    path: "/archive",
  });

  // The viewer covers the page, so hold the page still behind it. iOS Safari
  // ignores overflow on body alone, so the root element is locked as well.
  const isOpen = viewer !== null;
  useEffect(() => {
    if (!isOpen) return;
    const root = document.documentElement;
    const previous = [root.style.overflow, document.body.style.overflow];
    root.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      [root.style.overflow, document.body.style.overflow] = previous;
    };
  }, [isOpen]);

  const close = useCallback(() => {
    setViewer(null);
    opener.current?.focus();
  }, []);
  const step = useCallback(
    (delta: number) =>
      setViewer((v) => (v ? { ...v, index: (v.index + delta + v.images.length) % v.images.length } : v)),
    [],
  );

  return (
    <div className="w-full">
      <header className="mx-auto max-w-6xl px-6 pb-14 pt-32 md:pb-20 md:pt-40">
        <p className={`${eyebrow} mb-4 text-accent`}>Archive · Selected and earlier work</p>
        <h1 className="max-w-3xl text-4xl leading-tight md:text-6xl">
          Different disciplines.
          <br />
          One working practice.
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
          Art direction, product design, moving image and code. Every project here, current and earlier, with the
          detail one level down.
        </p>
      </header>

      <section aria-labelledby="current-title" className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <div className="mb-8 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h2 id="current-title" className="text-3xl md:text-4xl">
              Current work
            </h2>
            <span className={`${eyebrow} text-muted-foreground`}>2018 to now · {portfolioProjects.length} projects</span>
          </div>
          {byDate(portfolioProjects).map((project) => {
            // Stills only: the films belong in the case study.
            const stills = (project.media ?? []).filter((m) => m.type === "image").slice(0, 6);
            return (
              <Row key={project.slug} year={project.year} title={project.title} disciplines={DISCIPLINES[project.slug] ?? ""}>
                <div className="max-w-2xl space-y-3">
                  <p className="text-sm leading-relaxed text-foreground/90">{project.fullDescription}</p>
                  <p className={`${eyebrow} text-muted-foreground`}>
                    {project.role} / {project.client} / {project.status}
                  </p>
                  <Link
                    to={`/?study=${project.slug}`}
                    // Marked as opened from a list, so closing the study returns here.
                    state={{ studyFromGrid: true }}
                    className={`${eyebrow} inline-flex items-center gap-1.5 text-foreground transition-colors hover:text-accent`}
                  >
                    Read the full case study <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
                {stills.length > 0 && (
                  <MediaGrid
                    title={project.title}
                    images={stills}
                    onOpen={(index) => open(project.title, stills, index)}
                  />
                )}
              </Row>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="profile-title" className="border-t border-border bg-card/60">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <p className={`${eyebrow} mb-3 text-accent`}>How the disciplines connect</p>
          <h2 id="profile-title" className="mb-10 max-w-2xl text-3xl md:text-4xl">
            The value is in the handover between skills.
          </h2>
          <div className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {PROFILE.map(([title, body]) => (
              <article key={title} className="bg-background p-5">
                <h3 className="mb-2 text-lg">{title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="earlier-title" className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <div className="mb-3 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h2 id="earlier-title" className="text-3xl md:text-4xl">
              Earlier work
            </h2>
            <span className={`${eyebrow} text-muted-foreground`}>2009 to 2024</span>
          </div>
          <p className="mb-8 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Earlier brand stages, freelance films, music, culture, hospitality and the early web, each shown with its
            period and credits.
          </p>
          {(earlierWork as EarlierEntry[]).map((entry) => {
            const media = entry.media;
            const images = media.filter((m) => m.type === "image");
            const videos = media.filter((m) => m.type === "video");
            return (
              <Row key={entry.slug} year={entry.era} title={entry.title} disciplines={entry.disciplines}>
                <div className="max-w-2xl space-y-3">
                  <p className="text-sm leading-relaxed text-foreground/90">{entry.summary}</p>
                  <p className={`${eyebrow} text-muted-foreground`}>{entry.credit}</p>
                </div>
                <MediaGrid
                  title={entry.title}
                  videos={videos}
                  images={images}
                  dense={entry.density === "dense"}
                  onOpen={(index) => open(entry.title, images, index)}
                />
              </Row>
            );
          })}
        </div>
      </section>

      <ContactFoot />

      {viewer && (
        <Lightbox title={viewer.title} images={viewer.images} index={viewer.index} onClose={close} onStep={step} />
      )}
    </div>
  );
}
