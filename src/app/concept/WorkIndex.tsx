import { useCallback, useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { Link, useLocation, useNavigate, useSearchParams } from "react-router";
import { Lightbox } from "../components/Lightbox";
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight, X } from "lucide-react";
import { HomeSectionTitle } from "../components/HomeSectionTitle";
import { Dialog } from "@base-ui/react/dialog";
import useEmblaCarousel from "embla-carousel-react";
import { StudyCard, StudyCover } from "./StudyCard";
import { factCell, tagChip, type FactWidth } from "./study-styles";
import { imageRatio, StudyChapters, storyImages } from "./StudyStory";

import {
  portfolioProjects,
  selectedProjects,
  type PortfolioProject,
  type ProjectMediaItem,
} from "../data/portfolio";
import { gallery, home, profile, study } from "../data/site-content.json";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { imageVariants, posterUrl } from "../lib/responsive-image";
import { usePageMeta } from "../lib/usePageMeta";

const { work } = home;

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
    "press-feedback inline-flex size-11 items-center justify-center rounded-control border border-border bg-card p-2.5 text-foreground hover:border-accent hover:text-accent disabled:pointer-events-none disabled:opacity-35";
  return (
    <div>
      <div className="mb-3 flex min-h-11 items-center justify-between gap-3">
        <span className="label-mono text-accent">{label}</span>
        <div className="flex items-center gap-2">
          <span className="meta-mono text-muted-foreground">
            {count} {count === 1 ? unit : `${unit}s`}
          </span>
          {count > 1 && <div className="flex gap-1">
            <button
              type="button"
              onClick={() => embla?.scrollPrev()}
              disabled={!ends.prev}
              aria-label={study.scrollLeft.replace("{section}", () => label.toLowerCase())}
              className={arrow}
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => embla?.scrollNext()}
              disabled={!ends.next}
              aria-label={study.scrollRight.replace("{section}", () => label.toLowerCase())}
              className={arrow}
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>}
        </div>
      </div>
      {/* Focusable, so the row can be stepped with the arrow keys too. */}
      <div
        ref={viewportRef}
        role="region"
        tabIndex={count > 1 ? 0 : undefined}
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
    <ScrollStrip label={study.filmStrip.label} count={videos.length} unit={study.filmStrip.unit}>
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
            className={`w-auto shrink-0 rounded-control border border-border bg-black object-contain ${ROW_HEIGHT}`}
          />
        ))}
      </div>
    </ScrollStrip>
  );
}

function StudyDetail({
  project,
  onOpenImage,
  viewport,
}: {
  project: PortfolioProject;
  onOpenImage: (index: number) => void;
  viewport: RefObject<HTMLDivElement | null>;
}) {
  const media = project.media ?? [];
  const images = media.filter((m) => m.type === "image");
  // A study that leads with a video (Quiver's launch film) features it at full
  // width; the strip below keeps the supporting clips.
  const featured = media[0]?.type === "video" ? media[0] : undefined;
  const videos = media.filter((m) => m.type === "video" && m !== featured);
  const facts: [string, string, FactWidth][] = [
    [study.facts.role, project.role, "role"],
    [study.facts.client, project.client, "client"],
    [study.facts.year, project.year, "short"],
    [study.facts.status, project.status, "short"],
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
          there is one, otherwise the artwork from the project index.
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
            className="block aspect-video w-full rounded-t-panel border border-border bg-black"
          />
        ) : (
          <div data-testid="study-banner" className="overflow-hidden rounded-t-panel border border-border">
            <StudyCover project={project} />
          </div>
        )}
        <dl data-testid="study-facts" className="grid grid-cols-2 min-[24rem]:grid-cols-[minmax(0,1fr)_auto_minmax(min-content,.75fr)] md:grid-cols-[minmax(0,2fr)_minmax(0,1.25fr)_auto_auto] rounded-b-panel border-x border-b border-border bg-card">
          {facts.map(([term, value, width]) => (
            <div key={term} className={factCell({ width })}>
              <dt className="label-mono text-accent">{term}</dt>
              <dd className="mt-1.5 text-[15px] font-medium leading-snug text-foreground">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mx-auto max-w-[60rem]">
        <div className="mb-10 mt-10 space-y-4 sm:mb-12 sm:mt-14">
          {headline && (
            <h3 className="max-w-[24ch] text-balance text-4xl leading-[1.04] tracking-tight sm:text-5xl lg:text-[3.4rem]">
              {plain}
              {accent && headline.endsWith(accent) && <span className="text-accent">{accent}</span>}
            </h3>
          )}
          <p className="max-w-prose text-lg leading-relaxed text-foreground sm:text-[1.2rem]">
            {project.fullDescription}
          </p>
        </div>

        <StudyChapters project={project} onOpenImage={openBySrc} viewport={viewport} />

        {project.tags.length > 0 && (
          <ul aria-label={study.toolsLabel} className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li key={tag} className={tagChip()}>
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Films come before the remaining stills: the chapters have already
          shown images, but most studies have shown no film yet. */}
      {videos.length > 0 && (
        <div className="mt-14">
          <VideoStrip videos={videos} />
        </div>
      )}

      {rest.length > 0 && (
        <section aria-label={study.additionalImages} className="mt-14">
          <div className="flex items-baseline justify-between border-b border-border pb-3">
            <h3 className="text-2xl">{study.additionalImages}</h3>
            <span className="meta-mono text-muted-foreground">
              {rest.length} {study.more} {rest.length === 1 ? gallery.image : gallery.images}
            </span>
          </div>
          {/* Columns that keep every image at its own shape. */}
          <div className="mt-4 columns-2 gap-2 sm:columns-3 lg:columns-4">
            {rest.map((item) => (
              <button
                key={item.src}
                type="button"
                onClick={() => openBySrc(item.src)}
                aria-label={`${gallery.viewLarger} ${item.alt ?? project.title}`}
                style={{ aspectRatio: String(Math.max(0.5, imageRatio(item.src))) }}
                className="group/thumb mb-2 block w-full break-inside-avoid overflow-hidden rounded-control border border-border bg-foreground transition-colors hover:border-accent"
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

function indexLabel(index: number) {
  return String(index + 1).padStart(2, "0");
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
              <div className="page-frame flex items-center justify-between gap-4 py-2 sm:py-3">
                <div className="min-w-0">
                  <div className="meta-mono text-accent">
                    {index >= 0 && `${indexLabel(index)} · `}{project.category}
                  </div>
                  <Dialog.Title className="mt-1 text-2xl md:text-3xl">{project.title}</Dialog.Title>
                </div>
                <Dialog.Close
                  ref={closeRef}
                  className="action-secondary shrink-0"
                >
                  <X className="h-4 w-4" />
                  {gallery.close}
                </Dialog.Close>
              </div>
            </div>
            <div className="page-frame py-5 sm:py-8">
              <StudyDetail project={project} onOpenImage={onOpenImage} viewport={viewportRef} />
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
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [lightbox, setLightbox] = useState<LightboxState>(null);
  const cardRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // The open study lives in the URL (?study=quiver) so a study can be linked
  // to directly and the browser Back button closes it.
  const group = work.groups.find((entry) => entry.id === searchParams.get("discipline"));
  const visible = group ? selectedProjects.filter((project) => group.projects.includes(project.slug)) : selectedProjects;
  const selectGroup = (id: string) => {
    const next = new URLSearchParams(searchParams);
    if (id) next.set("discipline", id);
    else next.delete("discipline");
    setSearchParams(next, { replace: true, preventScrollReset: true });
  };
  const openSlug = searchParams.get(STUDY_PARAM);
  const openIndex = portfolioProjects.findIndex((p) => p.slug === openSlug);
  const openProject = openIndex >= 0 ? portfolioProjects[openIndex] : undefined;
  const [displayedIndex, setDisplayedIndex] = useState(openIndex);
  if (openIndex >= 0 && displayedIndex !== openIndex) setDisplayedIndex(openIndex);
  const displayedProject = portfolioProjects[displayedIndex];

  usePageMeta(openProject && {
    title: `${openProject.title} - ${profile.displayName}`,
    description: openProject.shortDescription,
    path: `/?study=${openProject.slug}`,
    noIndex: openProject.unlisted,
  });

  const openStudy = (slug: string) => {
    const next = new URLSearchParams(searchParams);
    next.set(STUDY_PARAM, slug);
    setSearchParams(next, { preventScrollReset: true, state: { studyFromGrid: true } });
  };

  const fromFeature = location.state?.studyOrigin === "feature";
  const fromPage = fromFeature || Boolean(location.state?.studyFromGrid);
  const returnToFeature = useRef(false);
  useEffect(() => {
    if (openProject) returnToFeature.current = fromFeature;
  }, [openProject, fromFeature]);
  const closeStudy = useCallback(() => {
    setLightbox(null);
    // Opened from the grid: step back so Back/Forward stay in step. Arrived on
    // a shared link: drop the parameter in place instead of leaving the site.
    if (fromPage) {
      navigate(-1);
      return;
    }
    const next = new URLSearchParams(searchParams);
    next.delete(STUDY_PARAM);
    setSearchParams(next, { replace: true, preventScrollReset: true });
  }, [fromPage, navigate, searchParams, setSearchParams]);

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
    <section id="work" className="scroll-mt-14 border-y border-border bg-card">
      <div className="page-frame section-space">
        <div className="work-heading">
          <HomeSectionTitle title={work.heading} />
          <label className="work-filter">
            <span className="sr-only">{work.filterLabel}</span>
            <select value={group?.id ?? ""} onChange={(event) => selectGroup(event.target.value)} aria-controls="project-collection">
              <option value="">{work.allLabel}</option>
              {work.groups.map((entry) => <option key={entry.id} value={entry.id}>{entry.label}</option>)}
            </select>
            <ChevronDown aria-hidden size={16} />
          </label>
        </div>
        <span className="sr-only" role="status">{work.resultCount.replace("{count}", String(visible.length))}</span>
        <ol id="project-collection" className="work-collection" data-filtered={Boolean(group)}>
          {visible.map((project) => (
            <StudyCard
              key={project.slug}
              project={project}
              onOpen={() => openStudy(project.slug)}
              cardRef={(el) => {
                cardRefs.current[project.slug] = el;
              }}
            />
          ))}
        </ol>
        <Link to="/archive" className="action-link mt-8 w-full justify-between border-y border-border py-4 sm:mt-12">
          {work.archiveButton} <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>

      {displayedProject && (
        <StudyOverlay
          key={displayedProject.slug}
          project={displayedProject}
          index={selectedProjects.indexOf(displayedProject)}
          isOpen={openProject !== undefined}
          lightboxOpen={lightbox !== null}
          onClose={closeStudy}
          onClosed={() => {
            setDisplayedIndex(-1);
            const opener = returnToFeature.current ? document.getElementById("featured-study") : cardRefs.current[displayedProject.slug];
            opener?.focus({ preventScroll: true });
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
