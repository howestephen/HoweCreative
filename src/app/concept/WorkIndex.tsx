import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router";
import { createPortal } from "react-dom";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { motion } from "motion/react";
import { Dialog } from "@base-ui/react/dialog";
import useEmblaCarousel from "embla-carousel-react";
import { factCell, tagChip, type FactWidth } from "./study-styles";
import { imageRatio, StudyChapters, storyImages } from "./StudyStory";

import {
  portfolioProjects,
  type PortfolioProject,
  type ProjectMediaItem,
} from "../data/portfolio";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { imageVariants, posterUrl, tileFit } from "../lib/responsive-image";
import { usePageMeta } from "../lib/usePageMeta";
import { useScrollReveal } from "../lib/scroll-reveal";

/** Outcome-first teasers - the one line a hiring manager reads. */
const TEASERS: Record<string, string> = {
  quiver:
    "Four client launch films from a sparse brief - concept, art direction, generative experimentation and final edit.",
  "solana-diary":
    "Seven services that turned live Solana data and news into designed posts - every one approved from my phone before it hit X.",
  "uncx-rebrand":
    "From Unicrypt to UNCX Network in stages - one visual system across 10+ product pages.",
  "uncx-video-system":
    "The pipeline behind 200+ videos at UNCX - templated 3D and motion production at launch cadence.",
  "badger-club":
    "Personal project in development: a badge-tracking app I am designing and building with AI-assisted tools.",
  "uncx-menu":
    "One navigation system for an entire product suite - researched, variable-driven, signed off and built.",
  "uncx-academy": "An education platform's brand and design system, fed by the video pipeline.",
  "uncx-app-concepts":
    "Product concepts and interactive prototypes at UNCX - helping the team decide what was worth building.",
  "noticia-lingo": "Personal project in development: a language-learning app that turns real news into interactive lessons.",
  sapien:
    "A launchpad's whole video voice for a UNCX partner - concept, every script and every film, with later shorts built in code.",
  tombland:
    "Two music videos for a musician, made entirely from licensed stock footage - chosen, cut to the music and styled to the artist's brand.",
  "switch-studios":
    "Release films and marketing packs for a suite of blackjack games - studio work from 2018 to 2021.",
};


/** A labelled carousel row on Embla, shared by the images and the films so
 *  both behave the same: drag or swipe freely, or step with the arrows,
 *  which grey out at either end. Drags that start on a film are left to the
 *  film's own controls, so scrubbing never pans the row. */
function ScrollStrip({
  label,
  count,
  unit,
  children,
}: {
  label: string;
  count: number;
  unit: string;
  /** The slides, laid out as a flex row. */
  children: ReactNode;
}) {
  const [viewportRef, embla] = useEmblaCarousel({
    align: "start",
    dragFree: true,
    containScroll: "trimSnaps",
    watchDrag: (_api, event) => !(event.target instanceof HTMLVideoElement),
  });
  const [ends, setEnds] = useState({ prev: false, next: false });
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    if (!embla) return;
    const update = () => {
      setEnds({ prev: embla.canScrollPrev(), next: embla.canScrollNext() });
      setProgress(Math.max(0, Math.min(1, embla.scrollProgress())));
    };
    update();
    embla.on("select", update).on("reInit", update).on("scroll", update);
    return () => {
      embla.off("select", update).off("reInit", update).off("scroll", update);
    };
  }, [embla]);

  const arrow =
    "press-feedback border border-border bg-card p-2.5 text-foreground hover:border-accent hover:text-accent disabled:pointer-events-none disabled:opacity-35";
  return (
    <div>
      <div className="mb-3 flex h-9 items-center justify-between gap-3">
        <span className="label-mono text-accent">{label}</span>
        <div className="flex items-center gap-2">
          <span className="meta-mono text-muted-foreground">
            {count} {count === 1 ? unit : `${unit}s`}
          </span>
          <div className="flex gap-1">
            <button
              type="button"
              onClick={() => embla?.scrollPrev()}
              disabled={!ends.prev}
              aria-label={`Scroll ${label.toLowerCase()} left`}
              className={arrow}
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => embla?.scrollNext()}
              disabled={!ends.next}
              aria-label={`Scroll ${label.toLowerCase()} right`}
              className={arrow}
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
      {/* Focusable, so the row can be stepped with the arrow keys too. */}
      <div
        ref={viewportRef}
        role="region"
        tabIndex={0}
        aria-label={label}
        data-carousel=""
        onKeyDown={(e) => {
          if (e.target !== e.currentTarget) return;
          if (e.key === "ArrowRight") embla?.scrollNext();
          if (e.key === "ArrowLeft") embla?.scrollPrev();
        }}
        className="overflow-hidden"
      >
        {children}
      </div>
      {/* Where the row is: a thin red bar that fills as it pans, shown only
          when there is more than one screen of it. */}
      {(ends.prev || ends.next) && (
        <div aria-hidden="true" className="mt-3 h-0.5 bg-border">
          <div className="h-full bg-accent" style={{ width: `${Math.max(8, progress * 100)}%` }} />
        </div>
      )}
    </div>
  );
}

/** The films row height. */
const ROW_HEIGHT = "h-36 sm:h-48";

/** A video's width over height, read from its poster (posters are frames
 *  of the film, so they share its shape). Falls back to 16:9. */
export function videoRatio(media: ProjectMediaItem): number {
  const size = media.poster ? imageVariants(media.poster) : undefined;
  return size ? size.w / size.h : 16 / 9;
}

function VideoStrip({ videos }: { videos: ProjectMediaItem[] }) {
  return (
    <ScrollStrip label="Films" count={videos.length} unit="film">
      {/* The same height as the images; each film keeps its own shape. */}
      <div className="flex items-start gap-2">
        {videos.map((media) => (
          <video
            key={media.src}
            src={media.src}
            poster={posterUrl(media.poster, 480)}
            controls
            preload="none"
            aria-label={media.alt}
            style={{ aspectRatio: String(videoRatio(media)) }}
            className={`w-auto shrink-0 border border-border bg-black object-contain ${ROW_HEIGHT}`}
          />
        ))}
      </div>
    </ScrollStrip>
  );
}

function StudyDetail({
  project,
  onOpenImage,
}: {
  project: PortfolioProject;
  onOpenImage: (index: number) => void;
}) {
  const media = project.media ?? [];
  const images = media.filter((m) => m.type === "image");
  // A study that leads with a video (Quiver's launch film) features it at full
  // width; the strip below keeps the supporting clips.
  const featured = media[0]?.type === "video" ? media[0] : undefined;
  const videos = media.filter((m) => m.type === "video" && m !== featured);
  const facts: [string, string, FactWidth][] = [
    ["Role", project.role, "role"],
    ["Client", project.client, "client"],
    ["Year", project.year, "short"],
    ["Status", project.status, "short"],
  ];
  // The lightbox steps through every image of the study, in media order.
  const openBySrc = (src: string) => onOpenImage(Math.max(0, images.findIndex((m) => m.src === src)));
  const shown = storyImages(project);
  const rest = images.filter((m) => !shown.has(m.src));
  const headline = project.story?.headline;
  const accent = project.story?.accent;
  const plain = headline && accent && headline.endsWith(accent) ? headline.slice(0, -accent.length) : headline;

  return (
    <div className="min-w-0">
      {/* One full-width 16:9 header for every study: the featured film where
          there is one, otherwise the card's key image on its own dark ground.
          The facts sit directly under it, as its caption. */}
      <div>
        {featured ? (
          <video
            src={featured.src}
            poster={posterUrl(featured.poster, 1440)}
            controls
            playsInline
            preload="none"
            aria-label={featured.alt ?? project.title}
            className="aspect-video w-full border border-border bg-black"
          />
        ) : (
          project.image && <StudyBanner src={project.image} />
        )}
        {/* Each fact takes the width its content needs: Role the most, Year
            and Status a fixed narrow cell. */}
        <dl data-testid="study-facts" className="flex flex-wrap border-x border-b border-border bg-card">
          {facts.map(([term, value, width]) => (
            <div key={term} className={factCell({ width })}>
              <dt className="label-mono text-accent">{term}</dt>
              <dd className="mt-1.5 text-[15px] font-medium leading-snug text-foreground">{value}</dd>
            </div>
          ))}
        </dl>
        {project.tags.length > 0 && (
          <ul aria-label="Tools and skills" className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li key={tag} className={tagChip()}>
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* The opening: the study's one-line idea, large, with the summary
          beside it behind a red rule. */}
      <div className="mt-14 mb-12 grid items-end gap-8 sm:mt-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12">
        {headline && (
          <h3 className="text-balance text-4xl leading-[1.04] tracking-tight sm:text-5xl lg:text-[3.4rem]">
            {plain}
            {accent && headline.endsWith(accent) && <span className="text-accent">{accent}</span>}
          </h3>
        )}
        <p
          className={`border-l-[3px] border-accent pl-5 text-lg leading-relaxed text-foreground sm:text-[1.2rem] ${
            headline ? "" : "lg:col-span-2 max-w-3xl"
          }`}
        >
          {project.fullDescription}
        </p>
      </div>

      <StudyChapters project={project} onOpenImage={openBySrc} />

      {/* Films come before the remaining stills: the chapters have already
          shown images, but most studies have shown no film yet. */}
      {videos.length > 0 && (
        <div className="mt-14">
          <VideoStrip videos={videos} />
        </div>
      )}

      {rest.length > 0 && (
        <section aria-label="Inside the work" className="mt-14">
          <div className="flex items-baseline justify-between border-b border-border pb-3">
            <h3 className="text-2xl">Inside the work</h3>
            <span className="meta-mono text-muted-foreground">
              {rest.length} more {rest.length === 1 ? "image" : "images"}
            </span>
          </div>
          {/* Columns that keep every image at its own shape. */}
          <div className="mt-4 columns-2 gap-2 sm:columns-3 lg:columns-4">
            {rest.map((item) => (
              <button
                key={item.src}
                type="button"
                onClick={() => openBySrc(item.src)}
                aria-label={`View larger: ${item.alt ?? project.title}`}
                style={{ aspectRatio: String(Math.max(0.5, imageRatio(item.src))) }}
                className="group/thumb mb-2 block w-full break-inside-avoid overflow-hidden border border-border bg-foreground transition-colors hover:border-accent"
              >
                <ImageWithFallback
                  src={item.src}
                  alt={item.alt ?? project.title}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-opacity group-hover/thumb:opacity-85"
                />
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

type LightboxState = { slug: string; index: number } | null;

const FOCUSABLE =
  'a[href], button:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])';

/** Keep Tab and Shift+Tab cycling inside `container`. */
function trapTab(e: KeyboardEvent, container: HTMLElement | null) {
  if (e.key !== "Tab" || !container) return;
  const focusable = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE));
  if (focusable.length === 0) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  const active = document.activeElement;
  if (e.shiftKey && (active === first || !container.contains(active))) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && (active === last || !container.contains(active))) {
    e.preventDefault();
    first.focus();
  }
}

const MAX_ZOOM = 4;

/** An image the viewer can pinch to zoom (up to 4x), pan while zoomed and
 *  double-tap to toggle, using a CSS transform instead of page zoom. */
function ZoomableImage({ src, alt, onBackdrop }: { src: string; alt: string; onBackdrop: () => void }) {
  const [view, setView] = useState({ scale: 1, x: 0, y: 0 });
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef<{ distance: number; scale: number } | null>(null);
  const lastTap = useRef(0);

  // iOS Safari fires its own gesture events for pinch; cancel them so the page
  // never zooms while the viewer is open.
  useEffect(() => {
    const block = (e: Event) => e.preventDefault();
    document.addEventListener("gesturestart", block);
    document.addEventListener("gesturechange", block);
    return () => {
      document.removeEventListener("gesturestart", block);
      document.removeEventListener("gesturechange", block);
    };
  }, []);

  const distance = () => {
    const [a, b] = [...pointers.current.values()];
    return Math.hypot(a.x - b.x, a.y - b.y);
  };

  return (
    <ImageWithFallback
      src={src}
      alt={alt}
      draggable={false}
      zoom={view.scale}
      style={{
        transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})`,
        touchAction: "none",
      }}
      // The image fills the padded stage and letterboxes inside it, so its
      // box never depends on which responsive copy has loaded.
      className="h-full w-full select-none object-contain"
      onClick={(e) => {
        // A click on the letterbox beside the picture still closes the viewer.
        const img = e.currentTarget;
        if (view.scale !== 1 || !img.naturalWidth) return;
        const box = img.getBoundingClientRect();
        const scale = Math.min(box.width / img.naturalWidth, box.height / img.naturalHeight);
        const w = img.naturalWidth * scale;
        const h = img.naturalHeight * scale;
        const x = e.clientX - box.left - (box.width - w) / 2;
        const y = e.clientY - box.top - (box.height - h) / 2;
        if (x < 0 || y < 0 || x > w || y > h) onBackdrop();
      }}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture?.(e.pointerId);
        pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pointers.current.size === 2) pinch.current = { distance: distance(), scale: view.scale };
      }}
      onPointerMove={(e) => {
        const previous = pointers.current.get(e.pointerId);
        if (!previous) return;
        pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pointers.current.size === 2 && pinch.current) {
          const scale = Math.min(MAX_ZOOM, Math.max(1, (pinch.current.scale * distance()) / pinch.current.distance));
          setView((v) => (scale === 1 ? { scale: 1, x: 0, y: 0 } : { ...v, scale }));
        } else if (pointers.current.size === 1 && view.scale > 1) {
          setView((v) => ({ ...v, x: v.x + e.clientX - previous.x, y: v.y + e.clientY - previous.y }));
        }
      }}
      onPointerUp={(e) => {
        pointers.current.delete(e.pointerId);
        if (pointers.current.size < 2) pinch.current = null;
        if (e.pointerType === "touch" && pointers.current.size === 0) {
          const now = Date.now();
          if (now - lastTap.current < 300) setView((v) => (v.scale > 1 ? { scale: 1, x: 0, y: 0 } : { scale: 2.5, x: 0, y: 0 }));
          lastTap.current = now;
        }
      }}
      onPointerCancel={(e) => {
        pointers.current.delete(e.pointerId);
        pinch.current = null;
      }}
    />
  );
}

/** Full-screen image viewer for a titled set of images. Shared by the study
 *  overlay and the archive page. */
export function Lightbox({
  title,
  images,
  index,
  onClose,
  onStep,
  container,
}: {
  title: string;
  images: ProjectMediaItem[];
  index: number;
  onClose: () => void;
  onStep: (delta: number) => void;
  /** Where to portal the viewer. A study's lightbox renders inside the study
   *  dialog, so the dialog's focus trap and outside-press handling treat it
   *  as part of the study; elsewhere it goes to <body>. */
  container?: HTMLElement | null;
}) {
  const current = images[index];
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        // Closing the viewer can re-enable the study's Escape handler before
        // this same event reaches it. Consume the key on the top layer.
        e.preventDefault();
        e.stopImmediatePropagation();
        onClose();
        return;
      }
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
      // The study overlay stays mounted underneath; keep focus up here.
      trapTab(e, containerRef.current);
    };
    // Scroll locking belongs to whatever opened the lightbox (the study
    // overlay or the archive page), so the lightbox never touches it.
    // Capture phase: the study dialog underneath consumes Escape on its way
    // up, so the lightbox has to hear it first.
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [onClose, onStep]);

  if (!current) return null;

  // Rendered through a portal to <body> so it escapes the `main` element's
  // stacking context (z-10). Nested inside main, even z-[200] sat below the
  // fixed site header (z-50), which hid the close button under the menu.
  return createPortal(
    <div
      ref={containerRef}
      // The browser's own pinch-zoom is disabled here: zooming the whole page
      // over a full-screen image exhausted memory on iPhones and crashed the
      // tab. ZoomableImage handles pinch and pan on the image alone.
      style={{ touchAction: "none" }}
      className="gallery-entrance fixed inset-0 z-[200] bg-background"
      role="dialog"
      aria-modal="true"
      aria-label={`${title} gallery`}
    >
      {/* Full-viewport centering box with padding that reserves room for the
          floating controls: because this box has a definite height (inset-0),
          `max-h-full` on the image resolves correctly and nothing is clipped.
          Clicking the empty area closes. */}
      <div
        className="gallery-stage absolute inset-0 flex items-center justify-center px-4 py-16 sm:px-20"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <ZoomableImage
          key={current.src}
          src={current.src}
          alt={current.alt ?? title}
          onBackdrop={onClose}
        />
      </div>

      {/* Controls float above the image and never affect its layout. */}
      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-4 p-3 sm:p-4">
        <span className="pointer-events-auto bg-background/80 px-2.5 py-1.5 meta-mono text-muted-foreground">
          {title} / {index + 1} of {images.length}
        </span>
        <button
          type="button"
          onClick={onClose}
          autoFocus
          className="press-feedback pointer-events-auto inline-flex shrink-0 items-center gap-2 bg-accent px-4 py-2.5 text-sm font-medium text-accent-foreground shadow-lg hover:bg-accent-hover"
        >
          <X className="h-4 w-4" />
          Close
        </button>
      </div>

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => onStep(-1)}
            aria-label="Previous image"
            className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-border bg-card/90 text-foreground shadow-md transition-colors hover:border-accent hover:text-accent sm:left-4"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => onStep(1)}
            aria-label="Next image"
            className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center border border-border bg-card/90 text-foreground shadow-md transition-colors hover:border-accent hover:text-accent sm:right-4"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      )}

      {current.alt && (
        <p className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/90 to-transparent px-5 pb-4 pt-8 text-center text-sm text-muted-foreground">
          {current.alt}
        </p>
      )}
    </div>,
    container ?? document.body,
  );
}

function indexLabel(index: number) {
  return String(index + 1).padStart(2, "0");
}

function shortCategory(project: PortfolioProject) {
  return project.category.split("/")[0].trim();
}

/** Card image, served at the size each screen needs (see ResponsiveImage).
 *  Projects without an image get a quiet typographic panel so the grid
 *  rhythm holds. */
function CardImage({ project }: { project: PortfolioProject }) {
  if (!project.image) {
    return (
      <div className="flex h-full w-full items-end bg-neutral-900 p-4">
        <span className="label-mono text-neutral-400">
          {shortCategory(project)}
        </span>
      </div>
    );
  }
  return (
    <ImageWithFallback
      src={project.image}
      alt=""
      loading="lazy"
      decoding="async"
      // Card art is a logo or key image on its own dark ground, so it is
      // contained and never cropped.
      className="study-card-art h-full w-full object-contain"
    />
  );
}

function StudyCard({
  project,
  index,
  spanTablet = false,
  onOpen,
  cardRef,
}: {
  project: PortfolioProject;
  index: number;
  spanTablet?: boolean;
  onOpen: () => void;
  cardRef: (el: HTMLButtonElement | null) => void;
}) {
  const teaser = TEASERS[project.slug] ?? project.shortDescription;

  return (
    <li className={spanTablet ? "sm:col-span-2 lg:col-span-1" : undefined}>
      <button
        ref={cardRef}
        type="button"
        onClick={onOpen}
        aria-haspopup="dialog"
        // A short name for screen readers instead of the whole card's text;
        // the teaser stays available as its description.
        aria-label={`${project.title}, ${shortCategory(project)}, ${project.year}`}
        aria-describedby={`card-${project.slug}-teaser`}
        className={
          spanTablet
            ? // Side by side while it spans two tablet columns, then stacked
              // like the rest on desktop.
              "study-card press-feedback group flex h-full w-full flex-col border border-border bg-card text-left hover:border-accent sm:grid sm:grid-cols-5 lg:flex"
            : // Every card is the same size: image above text.
              "study-card press-feedback group flex h-full w-full flex-col border border-border bg-card text-left hover:border-accent"
        }
      >
        <div
          className={
            // The card art is shown whole at its own 16:10 at every width,
            // so the UNCX mark stays in its bottom-left corner.
            `aspect-[16/10] w-full overflow-hidden bg-foreground${spanTablet ? " sm:col-span-3 sm:self-center lg:self-auto" : ""}`
          }
        >
          <CardImage project={project} />
        </div>

        <div
          className={`flex min-w-0 flex-1 flex-col gap-1 px-4 py-3 sm:gap-2 sm:p-5${spanTablet ? " sm:col-span-2 sm:justify-center lg:justify-start" : ""}`}
        >
          <div className="flex items-baseline justify-between gap-3 meta-mono">
            <span className="min-w-0 truncate text-accent">
              {indexLabel(index)} · {shortCategory(project)}
            </span>
            <span className="shrink-0 text-muted-foreground">{project.year}</span>
          </div>
          <h3 className="text-lg leading-snug text-foreground transition-colors group-hover:text-accent sm:text-xl">
            {project.title}
          </h3>
          <p id={`card-${project.slug}-teaser`} className="text-sm leading-snug text-muted-foreground sm:leading-relaxed">
            {teaser}
          </p>
          <span
            className="mt-auto inline-flex items-center gap-1.5 self-end pt-0.5 label-mono text-foreground transition-colors group-hover:text-accent sm:pt-2"
          >
            Read more
            <ArrowUpRight className="study-card-arrow h-3.5 w-3.5" />
          </span>
        </div>
      </button>
    </li>
  );
}

/** Lead image of a study without a film. When its size is known the banner
 * takes the image's own ratio, capped at the old banner height and centred,
 * so marks drawn into a corner of the art stay in the banner's corner. */
function StudyBanner({ src }: { src: string }) {
  return (
    <div
      data-testid="study-banner"
      className="aspect-video w-full overflow-hidden border border-border bg-foreground"
    >
      <ImageWithFallback src={src} alt="" decoding="async" className={`h-full w-full ${tileFit(src)}`} />
    </div>
  );
}

/** A study opens in a base-ui Dialog: it traps focus, locks the page behind
 *  it, and closes on Escape or via the Close button. The URL controls whether
 *  it is open. Base UI keeps the popup mounted during its exit. */
function StudyOverlay({
  project,
  index,
  isOpen,
  lightboxOpen,
  onClose,
  onClosed,
  onOpenImage,
  renderLightbox,
}: {
  project: PortfolioProject;
  index: number;
  isOpen: boolean;
  lightboxOpen: boolean;
  onClose: () => void;
  onClosed: () => void;
  onOpenImage: (index: number) => void;
  /** The image viewer, portalled into the dialog so it counts as inside it. */
  renderLightbox: (container: HTMLElement | null) => ReactNode;
}) {
  const [popup, setPopup] = useState<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // A new study always starts at its top.
  useEffect(() => {
    if (viewportRef.current) viewportRef.current.scrollTop = 0;
  }, [project.slug]);

  useEffect(() => {
    if (isOpen) return;
    popup?.querySelectorAll("video").forEach((video) => {
      if (!video.paused) video.pause();
    });
  }, [isOpen, popup]);

  // Chromium's native video controls stop keydown before it reaches the
  // document, where the dialog listens for Escape, so Escape from a film is
  // also heard on the popup in the capture phase.
  useEffect(() => {
    if (!popup) return;
    const onCapture = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !lightboxOpen && e.target instanceof HTMLVideoElement) onClose();
    };
    popup.addEventListener("keydown", onCapture, true);
    return () => popup.removeEventListener("keydown", onCapture, true);
  }, [popup, lightboxOpen, onClose]);

  return (
    <Dialog.Root
      open={isOpen}
      onOpenChange={(open) => {
        // While the lightbox is up it handles its own Escape and clicks.
        if (!open && !lightboxOpen) onClose();
      }}
      onOpenChangeComplete={(open) => {
        if (!open && !isOpen) onClosed();
      }}
    >
      <Dialog.Portal>
        <Dialog.Viewport
          ref={viewportRef}
          inert={!isOpen}
          className="study-viewport fixed inset-0 z-[150] overflow-y-auto overscroll-contain bg-neutral-900/70"
        >
          <Dialog.Popup
            ref={setPopup}
            initialFocus={closeRef}
            finalFocus={false}
            className="study-popup relative min-h-screen w-full bg-background"
          >
            <div className="sticky top-0 z-10 border-b border-border bg-background">
              <div className="mx-auto flex max-w-5xl items-start justify-between gap-4 px-5 py-4 sm:px-8">
                <div className="min-w-0">
                  <div className="meta-mono text-accent">
                    {indexLabel(index)} · {shortCategory(project)}
                  </div>
                  <Dialog.Title className="mt-1 text-2xl md:text-3xl">{project.title}</Dialog.Title>
                </div>
                <Dialog.Close
                  ref={closeRef}
                  className="press-feedback inline-flex shrink-0 items-center gap-2 bg-accent px-3.5 py-2 text-sm font-medium text-accent-foreground hover:bg-accent-hover"
                >
                  <X className="h-4 w-4" />
                  Close
                </Dialog.Close>
              </div>
            </div>
            <div className="mx-auto max-w-5xl px-5 py-7 sm:px-8 sm:py-9">
              <StudyDetail project={project} onOpenImage={onOpenImage} />
            </div>
            {renderLightbox(popup)}
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

const STUDY_PARAM = "study";

export function WorkIndex() {
  const headingReveal = useScrollReveal();
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [lightbox, setLightbox] = useState<LightboxState>(null);
  const cardRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // The open study lives in the URL (?study=quiver) so a study can be linked
  // to directly and the browser Back button closes it.
  const openSlug = searchParams.get(STUDY_PARAM);
  const openIndex = portfolioProjects.findIndex((p) => p.slug === openSlug);
  const openProject = openIndex >= 0 ? portfolioProjects[openIndex] : undefined;
  const [displayedIndex, setDisplayedIndex] = useState(openIndex);
  if (openIndex >= 0 && displayedIndex !== openIndex) setDisplayedIndex(openIndex);
  const displayedProject = portfolioProjects[displayedIndex];

  usePageMeta(openProject && {
    title: `${openProject.title} - Stephen Howe`,
    description: TEASERS[openProject.slug] ?? openProject.shortDescription,
    path: `/?study=${openProject.slug}`,
  });

  const openStudy = (slug: string) => {
    const next = new URLSearchParams(searchParams);
    next.set(STUDY_PARAM, slug);
    setSearchParams(next, { preventScrollReset: true, state: { studyFromGrid: true } });
  };

  const fromGrid = Boolean((location.state as { studyFromGrid?: boolean } | null)?.studyFromGrid);
  const closeStudy = useCallback(() => {
    setLightbox(null);
    // Opened from the grid: step back so Back/Forward stay in step. Arrived on
    // a shared link: drop the parameter in place instead of leaving the site.
    if (fromGrid) {
      navigate(-1);
      return;
    }
    const next = new URLSearchParams(searchParams);
    next.delete(STUDY_PARAM);
    setSearchParams(next, { replace: true, preventScrollReset: true });
  }, [fromGrid, navigate, searchParams, setSearchParams]);

  // Back (or the phone's back gesture) closes the study without going through
  // closeStudy, so drop the gallery whenever no study is open.
  useEffect(() => {
    if (!openProject) setLightbox(null);
  }, [openProject]);

  const lightboxProject = lightbox
    ? portfolioProjects.find((p) => p.slug === lightbox.slug)
    : undefined;

  // The thumbnail that opened the gallery, so focus returns to it on close.
  const lightboxOpener = useRef<HTMLElement | null>(null);
  const openLightbox = (slug: string, index: number) => {
    lightboxOpener.current = document.activeElement as HTMLElement | null;
    setLightbox({ slug, index });
  };
  const closeLightbox = useCallback(() => {
    setLightbox(null);
    lightboxOpener.current?.focus();
  }, []);

  const stepLightbox = useCallback((delta: number) => {
    setLightbox((prev) => {
      if (!prev) return prev;
      const project = portfolioProjects.find((p) => p.slug === prev.slug);
      const total = (project?.media ?? []).filter((m) => m.type === "image").length;
      if (total === 0) return prev;
      return { ...prev, index: (prev.index + delta + total) % total };
    });
  }, []);

  return (
    <section id="work" className="scroll-mt-24 border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <motion.h2 {...headingReveal} className="text-3xl md:text-4xl">Selected work</motion.h2>
          <span className="label-mono text-muted-foreground">
            2018-2026 · {portfolioProjects.length} projects
          </span>
        </div>
        <motion.p {...headingReveal} className="mb-12 max-w-xl text-sm leading-relaxed text-muted-foreground">
          Delivered work for employers and clients, alongside personal projects in development.
          Open a study for the brief, creative decisions and current outcome.
        </motion.p>

        <ol className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {portfolioProjects.map((project, index) => (
            <StudyCard
              key={project.slug}
              project={project}
              index={index}
              // Between 640 and 1023 the grid has two columns; an odd card
              // out spans both.
              spanTablet={index === portfolioProjects.length - 1 && index % 2 === 0}
              onOpen={() => openStudy(project.slug)}
              cardRef={(el) => {
                cardRefs.current[project.slug] = el;
              }}
            />
          ))}
        </ol>

        <div className="mt-10 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
            Earlier work from 2005 to 2024: brand stages, films, print, hospitality and the early web.
          </p>
          <Link
            to="/archive"
            className="press-feedback inline-flex min-h-11 shrink-0 items-center gap-1.5 self-start border border-foreground/25 px-4 py-2 label-mono text-foreground hover:border-accent hover:text-accent sm:self-auto"
          >
            Full archive <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {displayedProject && (
        <StudyOverlay
          key={displayedProject.slug}
          project={displayedProject}
          index={displayedIndex}
          isOpen={openProject !== undefined}
          lightboxOpen={lightbox !== null}
          onClose={closeStudy}
          onClosed={() => {
            setDisplayedIndex(-1);
            cardRefs.current[displayedProject.slug]?.focus({ preventScroll: true });
          }}
          onOpenImage={(imageIndex) => openLightbox(displayedProject.slug, imageIndex)}
          renderLightbox={(container) =>
            // Mounted and unmounted outright, never left mid-exit: a stalled
            // exit could leave a transparent, click-blocking layer behind.
            openProject &&
            lightbox &&
            lightboxProject && (
              <Lightbox
                title={lightboxProject.title}
                images={(lightboxProject.media ?? []).filter((m) => m.type === "image")}
                index={lightbox.index}
                onClose={closeLightbox}
                onStep={stepLightbox}
                container={container}
              />
            )
          }
        />
      )}
    </section>
  );
}
