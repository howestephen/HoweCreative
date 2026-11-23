import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useNavigationType } from "react-router";
import { Plus } from "lucide-react";

import earlierWork from "../data/earlier-work.json";
import { type ProjectMediaItem } from "../data/portfolio";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Lightbox } from "../concept/WorkIndex";
import { ContactFoot } from "../concept/ContactFoot";
import { posterUrl } from "../lib/responsive-image";
import { imageRatio } from "../concept/StudyStory";
import { usePageMeta } from "../lib/usePageMeta";
import { navigationScrollBehavior } from "../lib/navigation-scroll";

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
  credit?: string;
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
    >
      {video.captions && <track kind="captions" src={video.captions} srcLang="en" label="English" default />}
    </video>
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
      className={`group/thumb block w-full overflow-hidden border border-border bg-foreground transition-colors hover:border-accent ${className}`}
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
 * Media fills the width of its column: in a grid of three (two on tablets,
 * one on phones), a last row that would be short shares the full width, so a
 * lone film runs full width and a pair splits it in half. Use with
 * `FILL_GRID` on the container.
 */
const FILL_GRID = "grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-6";
export function fillSpan(index: number, count: number): string {
  if (count === 4) return "sm:col-span-1 lg:col-span-3";
  const lgLeft = count % 3;
  const lg = lgLeft > 0 && index >= count - lgLeft ? (lgLeft === 1 ? "lg:col-span-6" : "lg:col-span-3") : "lg:col-span-2";
  const sm = count % 2 === 1 && index === count - 1 ? "sm:col-span-2" : "sm:col-span-1";
  return `${sm} ${lg}`;
}

/** Masonry columns capped at the number of pieces, so no column stands empty. */
function fillColumns(count: number): string {
  const sm = ["columns-1", "columns-1", "sm:columns-2", "sm:columns-3"][Math.min(count, 3)];
  const lg = ["", "lg:columns-1", "lg:columns-2", "lg:columns-3", "lg:columns-4"][Math.min(count, 4)];
  return `${count === 1 ? "columns-1" : "columns-2"} ${sm} ${lg}`;
}

/** Height of a piece per unit of its width. */
const filmHeight = 9 / 16;
const stillHeight = (m: ProjectMediaItem) => 1 / Math.max(0.5, imageRatio(m.src));

/**
 * The share of a masonry block left empty: pieces flow down `columns`
 * columns in order, as CSS columns pour them, and every column is measured
 * against the tallest.
 */
export function columnWaste(heights: readonly number[], columns: number): number {
  const total = heights.reduce((a, b) => a + b, 0);
  const fits = (limit: number) => {
    let used = 1;
    let run = 0;
    for (const h of heights) {
      if (run + h > limit && run > 0) {
        used += 1;
        run = 0;
      }
      run += h;
    }
    return used <= columns;
  };
  let low = Math.max(...heights);
  let high = total;
  for (let i = 0; i < 40; i++) {
    const mid = (low + high) / 2;
    if (fits(mid)) high = mid;
    else low = mid;
  }
  return 1 - total / (columns * high);
}

/** Split `count` pieces into the fewest rows of at most `perRow`, as evenly as possible. */
export function rowSizes(count: number, perRow: number): number[] {
  const rows = Math.ceil(count / perRow);
  return Array.from({ length: rows }, (_, i) => Math.floor(count / rows) + (i < count % rows ? 1 : 0));
}

type Piece = { kind: "film"; media: ProjectMediaItem } | { kind: "still"; media: EarlierMedia };

/**
 * A row's media, organised rather than poured in, and always filling the
 * width of its column. Films and stills sit side by side when their heights
 * match: the films in a grid on the left, the stills in a column on the
 * right, with any films the stills cannot match running beneath. When the
 * stills would outrun the films, the films lead and the stills follow. A few
 * pieces share one row edge to edge; pieces of one shape fill rows of three;
 * mixed shapes pour into columns, or, where columns would leave gaps, into
 * rows sized so each row ends level. A long run of stills can be set dense.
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
  const openOf = (media: ProjectMediaItem) => () => onOpen(images.indexOf(media));
  const landscape = (m: ProjectMediaItem) => {
    const r = imageRatio(m.src);
    return r >= 1.5 && r <= 2.1;
  };
  // Landscape stills that outnumber the films share one even grid with them.
  const uniform =
    videos.length > 0 &&
    images.length > Math.ceil(videos.length / 2) + 1 &&
    images.every(landscape);
  if (uniform) {
    const count = videos.length + images.length;
    return (
      <div data-testid="media-grid" className={FILL_GRID}>
        {videos.map((video, i) => (
          <Film key={video.src} video={video} title={title} className={fillSpan(i, count)} />
        ))}
        {images.map((media, i) => (
          <button
            key={media.src}
            type="button"
            onClick={openOf(media)}
            aria-label={`View larger: ${media.alt ?? title}`}
            className={`group/thumb block aspect-video overflow-hidden border border-border bg-foreground transition-colors hover:border-accent ${fillSpan(videos.length + i, count)}`}
          >
            <ImageWithFallback
              src={media.src}
              alt={media.alt ?? title}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-opacity group-hover/thumb:opacity-85"
            />
          </button>
        ))}
      </div>
    );
  }

  // Films beside stills: a landscape still in the third column is one film
  // row high. Only as many film rows go beside as the stills are tall; the
  // rest run beneath. If the stills are far taller than the films, the
  // films lead instead.
  const manyFilms = videos.length >= 3 && images.length > 0;
  const stillRows = images.reduce((sum, m) => sum + stillHeight(m) / filmHeight, 0);
  const besideCount = Math.min(videos.length, Math.max(1, Math.round(stillRows)) * 2);
  const filmsBeside = manyFilms && videos.length - besideCount >= 3 ? videos.slice(0, besideCount) : videos;
  const filmSplit = manyFilms && stillRows <= Math.ceil(filmsBeside.length / 2) * 1.25 + 0.25;
  const filmsFirst = manyFilms && !filmSplit;
  const filmsBelow = filmSplit ? videos.slice(filmsBeside.length) : [];

  const aside = filmSplit ? images : videos.length > 0 ? [] : images.filter((m) => m.aside);
  const main = filmSplit ? [] : images.filter((m) => videos.length > 0 || !m.aside);
  const split = aside.length > 0 && (videos.length > 0 || main.length > 0);
  const inlineFilms = filmSplit || filmsFirst || main.length === 0 ? [] : videos;
  const pieces: Piece[] = [
    ...inlineFilms.map((media): Piece => ({ kind: "film", media })),
    ...main.map((media): Piece => ({ kind: "still", media })),
  ];
  const heightOf = (p: Piece) => (p.kind === "film" ? filmHeight : stillHeight(p.media));

  const oneRow = !dense && pieces.length > 0 && pieces.length <= 4;
  const ratios = main.map((m) => imageRatio(m.src));
  const evenShapes =
    !oneRow && !dense && inlineFilms.length === 0 && ratios.length > 0 && Math.max(...ratios) / Math.min(...ratios) < 1.08;
  const columnCount = dense ? 6 : Math.min(pieces.length, split ? 3 : 4);
  const poured =
    !oneRow && !evenShapes && pieces.length > 0 && columnWaste(pieces.map(heightOf), columnCount) < 0.12;
  const rows = !oneRow && !evenShapes && !poured && pieces.length > 0;

  const renderPiece = (p: Piece, className = "") =>
    p.kind === "film" ? (
      <Film key={p.media.src} video={p.media} title={title} className={className} />
    ) : (
      <Still key={p.media.src} media={p.media} title={title} onOpen={openOf(p.media)} className={className} />
    );
  // Columns sized by each piece's width per unit of height, so a row ends level.
  const levelColumns = (widths: readonly number[]) =>
    ({ "--cols": widths.map((w) => `minmax(0,${w.toFixed(3)}fr)`).join(" ") }) as React.CSSProperties;

  const rowGroups: Piece[][] = [];
  if (rows) {
    let at = 0;
    for (const size of rowSizes(pieces.length, columnCount)) {
      rowGroups.push(pieces.slice(at, at + size));
      at += size;
    }
  }
  const columns = filmSplit ? "lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]" : "lg:grid-cols-[minmax(0,3fr)_minmax(0,1fr)]";

  return (
    <div data-testid="media-grid" className={split ? `grid gap-2 lg:items-start ${columns}` : "space-y-2"}>
      {(images.length === 0 || filmsFirst) && (
        // Films on their own run three to a row (four make two pairs); a
        // short last row fills the width.
        <div className={FILL_GRID}>
          {videos.map((video, i) => (
            <Film key={video.src} video={video} title={title} className={fillSpan(i, videos.length)} />
          ))}
        </div>
      )}
      {filmSplit && (
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {filmsBeside.map((video, i) => (
            <Film
              key={video.src}
              video={video}
              title={title}
              className={filmsBeside.length % 2 === 1 && i === filmsBeside.length - 1 ? "sm:col-span-2" : ""}
            />
          ))}
        </div>
      )}
      {oneRow && (
        // A few pieces share one row edge to edge: any films stacked in one
        // column, each still in its own, all ending level.
        <div
          className="grid grid-cols-1 gap-2 sm:[grid-template-columns:var(--cols)]"
          style={levelColumns([
            ...(inlineFilms.length > 0 ? [1 / (inlineFilms.length * filmHeight)] : []),
            ...main.map((m) => 1 / stillHeight(m)),
          ])}
        >
          {inlineFilms.length > 0 && (
            <div className="grid gap-2">{inlineFilms.map((video) => <Film key={video.src} video={video} title={title} />)}</div>
          )}
          {main.map((media) => (
            <Still key={media.src} media={media} title={title} onOpen={openOf(media)} />
          ))}
        </div>
      )}
      {evenShapes && (
        <div className={FILL_GRID}>
          {main.map((media, i) => (
            <Still key={media.src} media={media} title={title} onOpen={openOf(media)} className={fillSpan(i, main.length)} />
          ))}
        </div>
      )}
      {poured && (
        <div className={dense ? "columns-3 gap-2 sm:columns-5 lg:columns-6" : `gap-2 ${fillColumns(columnCount)}`}>
          {pieces.map((p) => renderPiece(p, "mb-2 break-inside-avoid"))}
        </div>
      )}
      {rows && (
        <div className="space-y-2">
          {rowGroups.map((group) => (
            <div
              key={group[0].media.src}
              className={`grid gap-2 sm:[grid-template-columns:var(--cols)] ${dense ? "grid-cols-2" : "grid-cols-1"}`}
              style={levelColumns(group.map((p) => 1 / heightOf(p)))}
            >
              {group.map((p) => renderPiece(p))}
            </div>
          ))}
        </div>
      )}
      {aside.length > 0 && (
        // One column: wide banners and logos read better stacked at full width.
        <div>
          {aside.map((media) => (
            <Still key={media.src} media={media} title={title} onOpen={openOf(media)} className="mb-2" />
          ))}
        </div>
      )}
      {filmsBelow.length > 0 && (
        <div className={`${FILL_GRID} lg:col-span-2`}>
          {filmsBelow.map((video, i) => (
            <Film key={video.src} video={video} title={title} className={fillSpan(i, filmsBelow.length)} />
          ))}
        </div>
      )}
    </div>
  );
}

const setRowClosing = (row: HTMLDetailsElement, closing: boolean) => {
  row.toggleAttribute("data-closing", closing);
  if (row.lastElementChild instanceof HTMLElement) row.lastElementChild.inert = closing;
};

const setRowTravelDuration = (row: HTMLDetailsElement, canStyleDisclosure: boolean) => {
  const content = row.lastElementChild?.firstElementChild;
  if (!(content instanceof HTMLElement)) return;
  const wasOpen = row.open;
  // Measure the full inner grid, even when the outer panel is clipped.
  row.setAttribute("data-measuring", "");
  if (!canStyleDisclosure && !wasOpen) row.open = true;
  const distance = content.getBoundingClientRect().height;
  if (!canStyleDisclosure && !wasOpen) row.open = false;
  row.removeAttribute("data-measuring");

  // One CSS pixel per millisecond keeps the same pace for short and tall rows.
  row.style.setProperty("--archive-travel", `${Math.round(distance)}ms`);
  row.setAttribute("data-paced", "");
};

function Row({
  year,
  title,
  disciplines,
  onToggle,
  children,
}: {
  year: string;
  title: string;
  disciplines: string;
  onToggle: () => void;
  children: React.ReactNode;
}) {
  return (
    <details
      className="archive-row group/row border-t border-border last:border-b"
      onToggle={(event) => {
        const row = event.currentTarget;
        if (!row.open) {
          if (!row.hasAttribute("data-closing")) row.removeAttribute("data-paced");
          row.querySelectorAll("video").forEach((video) => {
            if (!video.paused) video.pause();
          });
        }
        onToggle();
      }}
    >
      <summary className="group/summary grid cursor-pointer list-none scroll-mt-[calc(3.5rem+1px)] grid-cols-[4.5rem_minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-1 py-5 sm:grid-cols-[6rem_minmax(0,1fr)_minmax(0,1.2fr)_auto] [&::-webkit-details-marker]:hidden">
        {/* On phones a two-line date spans both lines, so the disciplines sit tight under the title. */}
        <span className={`${eyebrow} row-span-2 text-muted-foreground sm:row-span-1`}>{year}</span>
        <h3 className="text-lg leading-snug text-foreground transition-colors group-hover/summary:text-accent sm:text-xl">{title}</h3>
        <span className="col-start-2 text-sm text-muted-foreground sm:col-start-auto">{disciplines}</span>
        <Plus
          aria-hidden="true"
          className="archive-indicator col-start-3 row-start-1 h-4 w-4 text-muted-foreground group-hover/summary:text-accent group-open/row:rotate-45 sm:col-start-4"
        />
      </summary>
      {/* The words run along the top; everything to look at sits beneath them. */}
      <div className="archive-panel min-h-0">
        <div className="grid gap-6 pb-8 sm:pl-[7rem]">{children}</div>
      </div>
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
      "Earlier work by Stephen Howe from 2005 to 2024, including university films, brand identities, training films, event print and websites.",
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

  // Open all / Close all: the label follows the rows, however they were opened.
  const entries = earlierWork as EarlierEntry[];
  const listRef = useRef<HTMLDivElement>(null);
  const [allOpen, setAllOpen] = useState(false);
  const rows = useCallback(() => [...(listRef.current?.querySelectorAll("details") ?? [])], []);
  const syncOpen = useCallback(() => setAllOpen(rows().every((row) => row.open)), [rows]);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const finishOnReduction = () => {
      if (!reducedMotion?.matches) return;
      list.querySelectorAll<HTMLDetailsElement>("details[data-closing]").forEach((row) => {
        setRowClosing(row, false);
        row.removeAttribute("data-paced");
      });
    };
    const finishClosure = (event: AnimationEvent) => {
      if (event.animationName !== "archive-collapse" || !(event.target instanceof HTMLElement)) return;
      const panel = event.target;
      const row = panel.parentElement;
      if (!(row instanceof HTMLDetailsElement)) return;
      // A rapid reopen and close may have replaced the cancelled animation.
      if (event.type === "animationcancel" && panel.getAnimations().some(
        (animation) => animation instanceof CSSAnimation && animation.animationName === event.animationName,
      )) return;
      setRowClosing(row, false);
      if (!row.open) row.removeAttribute("data-paced");
    };
    list.addEventListener("animationend", finishClosure);
    list.addEventListener("animationcancel", finishClosure);
    reducedMotion?.addEventListener?.("change", finishOnReduction);
    return () => {
      list.removeEventListener("animationend", finishClosure);
      list.removeEventListener("animationcancel", finishClosure);
      reducedMotion?.removeEventListener?.("change", finishOnReduction);
    };
  }, []);

  const toggleAll = () => {
    const next = !allOpen;
    // Apply the bulk change without opening or closing every media grid in motion.
    listRef.current?.setAttribute("data-instant", "");
    for (const row of rows()) {
      setRowClosing(row, false);
      row.removeAttribute("data-paced");
      row.open = next;
    }
    setAllOpen(next);
  };

  return (
    <div className="w-full">
      <section aria-labelledby="earlier-title" className="mx-auto max-w-6xl px-6 pb-16 pt-32 md:pb-24 md:pt-40">
        <div className="page-intro">
          <p className={`${eyebrow} mb-4 text-accent`}>Archive</p>
          <h1 id="earlier-title" className="text-4xl leading-tight md:text-6xl">
            Earlier work
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
            Films, identities, print and websites from 2005 to 2024, from university
            projects to freelance and in-house work. For recent projects, see the{" "}
            <Link to="/#work" className="text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-accent">
              current case studies
            </Link>
            .
          </p>
        </div>
        <div className="mt-10 flex items-baseline justify-between gap-4 border-b border-border pb-3">
          <span className={`${eyebrow} text-muted-foreground`}>
            {entries.length} projects / 2005 to 2024
          </span>
          <button
            type="button"
            onClick={toggleAll}
            aria-pressed={allOpen}
            className={`${eyebrow} press-feedback inline-flex min-h-11 items-center text-foreground hover:text-accent`}
          >
            {allOpen ? "Close all" : "Open all"}
          </button>
        </div>
        <div
          ref={listRef}
          className="archive-list [&>details:first-child]:border-t-0"
          onClickCapture={(event) => {
            if (!(event.target instanceof Element)) return;
            const summary = event.target.closest("summary");
            const row = summary?.parentElement;
            if (!summary || !(row instanceof HTMLDetailsElement)) return;
            const list = event.currentTarget;
            const motion = window.matchMedia?.("(prefers-reduced-motion: no-preference)").matches ?? false;
            const canStyleDisclosure = window.CSS?.supports?.("selector(details::details-content)") ?? false;
            if (motion) setRowTravelDuration(row, canStyleDisclosure);
            setRowClosing(row, motion && canStyleDisclosure && row.open);
            list.removeAttribute("data-instant");
            if (!row.open && window.matchMedia?.("(max-width: 639px)").matches) {
              // Wait for the summary's native click action to open the row.
              window.requestAnimationFrame(() => {
                if (row.open && row.isConnected && !list.hasAttribute("data-instant")) {
                  summary.scrollIntoView({ behavior: navigationScrollBehavior(), block: "start" });
                }
              });
            }
          }}
        >
          {entries.map((entry) => {
            const media = entry.media;
            const images = media.filter((m) => m.type === "image");
            const videos = media.filter((m) => m.type === "video");
            return (
              <Row key={entry.slug} year={entry.era} title={entry.title} disciplines={entry.disciplines} onToggle={syncOpen}>
                {/* One paragraph under the title: what it was, then who made what. */}
                <p className="max-w-2xl text-sm leading-relaxed text-foreground/90">
                  {entry.summary}{entry.credit && ` ${entry.credit}`}
                </p>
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
