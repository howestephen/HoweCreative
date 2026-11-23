import type { ReactNode, RefObject } from "react";
import { motion } from "motion/react";

import type { PortfolioProject, PortfolioSection, ProjectMediaItem, StoryChapter } from "../data/portfolio";
import { gallery, study } from "../data/site-content.json";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { imageVariants } from "../lib/responsive-image";
import { useStudyScrollReveal } from "../lib/scroll-reveal";

type StudyViewportRef = RefObject<HTMLDivElement | null>;

/** The seven sections, told as three chapters. */
const CHAPTERS = [
  { key: "brief", number: "01", sections: ["context", "problem", "constraints"] },
  { key: "approach", number: "02", sections: ["decisions", "compromises"] },
  { key: "result", number: "03", sections: ["outcome", "learning"] },
] as const;

/** An image's own width over height, so nothing is cropped to fit a slot. */
export function imageRatio(src: string): number {
  const meta = imageVariants(src);
  return meta ? meta.w / meta.h : 16 / 9;
}

/** A section body: prose, or a list when every line starts with "- ". */
function Body({ text, dark }: { text: string; dark: boolean }) {
  const lines = text.split("\n").map((line) => line.trim()).filter(Boolean);
  const tone = dark ? "text-background/90" : "text-foreground/85";
  if (lines.length > 0 && lines.every((line) => line.startsWith("- "))) {
    return (
      <ul className="mt-2 space-y-2">
        {lines.map((line, index) => (
          <li key={index} className={`relative pl-5 text-[15px] leading-relaxed sm:text-base ${tone}`}>
            <span aria-hidden="true" className="absolute left-0 top-[0.8em] h-px w-2.5 bg-accent" />
            {line.slice(2)}
          </li>
        ))}
      </ul>
    );
  }
  return <p className={`mt-2 text-[15px] leading-relaxed sm:text-base ${tone}`}>{text}</p>;
}

function Section({ section, dark, viewport, large = false }: {
  section: PortfolioSection;
  dark: boolean;
  viewport: StudyViewportRef;
  large?: boolean;
}) {
  const reveal = useStudyScrollReveal<HTMLElement>(viewport, 18, 0.6);
  return (
    <motion.section {...reveal} aria-label={section.title}>
      <div className={`label-mono ${dark ? "text-background/60" : "text-accent"}`}>{section.title}</div>
      {large ? (
        <p className="mt-3 font-[family-name:var(--font-headline)] text-xl leading-snug text-background sm:text-2xl">
          {section.body}
        </p>
      ) : (
        <Body text={section.body} dark={dark} />
      )}
    </motion.section>
  );
}

/** A row of images that share one height and fill the width, each at its own
 *  shape: wider images take more of the row, nothing is cropped. */
function ImageRow({
  srcs,
  media,
  onOpen,
  caption,
  dark,
}: {
  srcs: string[];
  media: ProjectMediaItem[];
  onOpen: (src: string) => void;
  caption?: string;
  dark: boolean;
}) {
  if (srcs.length === 0) return null;
  return (
    <figure className="mt-7">
      <div className="flex gap-2">
        {srcs.map((src) => {
          const ratio = imageRatio(src);
          const alt = media.find((m) => m.src === src)?.alt ?? "";
          return (
            <button
              key={src}
              type="button"
              onClick={() => onOpen(src)}
              aria-label={`${gallery.viewLarger} ${alt}`}
              style={{ flex: `${ratio} 1 0%`, aspectRatio: String(ratio) }}
              className="group/img min-w-0 overflow-hidden rounded-control border border-border bg-foreground transition-colors hover:border-accent"
            >
              <ImageWithFallback
                src={src}
                alt={alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-opacity group-hover/img:opacity-90"
              />
            </button>
          );
        })}
      </div>
      {caption && (
        <figcaption className={`mt-2 text-xs leading-relaxed ${dark ? "text-background/60" : "text-muted-foreground"}`}>
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/** The chapter's last section beside one image at its own shape. */
function Feature({
  section,
  src,
  media,
  onOpen,
  dark,
  large,
  viewport,
}: {
  section: PortfolioSection;
  src: string;
  media: ProjectMediaItem[];
  onOpen: (src: string) => void;
  dark: boolean;
  /** The result's reflection keeps its larger serif beside an image too. */
  large: boolean;
  viewport: StudyViewportRef;
}) {
  const ratio = imageRatio(src);
  const alt = media.find((m) => m.src === src)?.alt ?? "";
  // Portrait images sit in a narrow column; landscape ones take half.
  const column = ratio < 1 ? "sm:grid-cols-[minmax(0,1fr)_16rem]" : "sm:grid-cols-2";
  return (
    <div
      className={`mt-8 grid items-start gap-6 border-t pt-7 ${column} ${dark ? "border-background/15" : "border-border"}`}
    >
      <Section section={section} dark={dark} large={large} viewport={viewport} />
      <button
        type="button"
        onClick={() => onOpen(src)}
        aria-label={`${gallery.viewLarger} ${alt}`}
        style={{ aspectRatio: String(ratio) }}
        className="group/img w-full overflow-hidden rounded-control border border-border bg-foreground transition-colors hover:border-accent"
      >
        <ImageWithFallback
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-opacity group-hover/img:opacity-90"
        />
      </button>
    </div>
  );
}

function ChapterHeading({ number, title, dark, viewport }: {
  number: string;
  title: string;
  dark: boolean;
  viewport: StudyViewportRef;
}) {
  const reveal = useStudyScrollReveal<HTMLDivElement>(viewport, 40, 0.35);

  return (
    <motion.div {...reveal} className="chapter-heading flex items-baseline gap-4 lg:block">
      <div className={`font-[family-name:var(--font-headline)] text-5xl leading-none sm:text-6xl ${dark ? "text-[#ff4d6d]" : "text-accent"}`}>
        {number}
      </div>
      <h3 className="text-2xl sm:text-3xl lg:mt-4">{title}</h3>
    </motion.div>
  );
}

function Chapter({
  number,
  title,
  sectionIds,
  sections,
  plan,
  media,
  onOpen,
  dark,
  viewport,
}: {
  number: string;
  title: string;
  sectionIds: readonly PortfolioSection["id"][];
  sections: PortfolioSection[];
  plan: StoryChapter | undefined;
  media: ProjectMediaItem[];
  onOpen: (src: string) => void;
  dark: boolean;
  viewport: StudyViewportRef;
}) {
  const mine = sectionIds
    .map((id) => sections.find((section) => section.id === id))
    .filter((s): s is PortfolioSection => Boolean(s));
  if (mine.length === 0) return null;
  // With a feature image, the last section moves beside it.
  const featured = plan?.feature ? mine[mine.length - 1] : undefined;
  const above = featured ? mine.slice(0, -1) : mine;
  // The brief's first two sections pair up; everything else runs full width.
  const pairs = number === "01" && above.length >= 2;

  let body: ReactNode;
  if (number === "03") {
    body = (
      <div className="space-y-8">
        {above.map((section, index) => (
          <Section key={section.title} section={section} dark={dark} large={index > 0} viewport={viewport} />
        ))}
      </div>
    );
  } else {
    body = (
      <>
        <div className={pairs ? "grid gap-6 sm:grid-cols-2" : "space-y-6"}>
          {above.slice(0, pairs ? 2 : above.length).map((section) => (
            <Section key={section.title} section={section} dark={dark} viewport={viewport} />
          ))}
        </div>
        {pairs &&
          above.slice(2).map((section) => (
            <div key={section.title} className="mt-6">
              <Section section={section} dark={dark} viewport={viewport} />
            </div>
          ))}
      </>
    );
  }

  return (
    <article
      aria-label={title}
      className={`grid rounded-panel lg:grid-cols-[12.5rem_minmax(0,1fr)] ${
        dark ? "bg-foreground text-background" : "border border-border bg-card"
      }`}
    >
      <div className={`px-6 pt-7 pb-2 sm:px-9 lg:border-r lg:px-6 lg:py-8 ${dark ? "border-background/15" : "border-border"}`}>
        <ChapterHeading number={number} title={title} dark={dark} viewport={viewport} />
      </div>
      <div className="min-w-0 px-6 pt-4 pb-8 sm:px-9 sm:py-8">
        {body}
        <ImageRow srcs={plan?.images ?? []} media={media} onOpen={onOpen} caption={plan?.caption} dark={dark} />
        {featured && plan?.feature && (
          <Feature
            section={featured}
            src={plan.feature}
            media={media}
            onOpen={onOpen}
            dark={dark}
            large={number === "03"}
            viewport={viewport}
          />
        )}
      </div>
    </article>
  );
}

/** The study told in three chapters, with each chapter's chosen images. */
export function StudyChapters({
  project,
  onOpenImage,
  viewport,
}: {
  project: PortfolioProject;
  onOpenImage: (src: string) => void;
  viewport: StudyViewportRef;
}) {
  const media = project.media ?? [];
  return (
    <div className="space-y-7 md:space-y-10">
      {CHAPTERS.map((chapter) => (
        <Chapter
          key={chapter.key}
          number={chapter.number}
          title={study.chapters[chapter.key]}
          sectionIds={chapter.sections}
          sections={project.overlaySections}
          plan={project.story?.[chapter.key]}
          media={media}
          onOpen={onOpenImage}
          dark={chapter.key === "result"}
          viewport={viewport}
        />
      ))}
    </div>
  );
}

/** Images the chapters already show, so "Inside the work" can leave them out. */
export function storyImages(project: PortfolioProject): Set<string> {
  const used = new Set<string>();
  for (const chapter of CHAPTERS) {
    const plan = project.story?.[chapter.key];
    for (const src of plan?.images ?? []) used.add(src);
    if (plan?.feature) used.add(plan.feature);
  }
  return used;
}
