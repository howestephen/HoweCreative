import type { ReactNode } from "react";

import type { PortfolioProject, PortfolioSection, ProjectMediaItem, StoryChapter } from "../data/portfolio";
import { gallery, study } from "../data/site-content.json";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { imageVariants } from "../lib/responsive-image";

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

/** A section body: prose, or a list when every line starts with "- ". The
 *  lead size is the result's outcome, the chapter's main statement. */
function Body({ text, dark, lead }: { text: string; dark: boolean; lead: boolean }) {
  const lines = text.split("\n").map((line) => line.trim()).filter(Boolean);
  const tone = dark ? (lead ? "text-background" : "text-background/85") : "text-foreground/85";
  const size = lead ? "text-lg leading-snug sm:text-xl sm:leading-snug" : "text-[15px] leading-relaxed sm:text-base";
  if (lines.length > 0 && lines.every((line) => line.startsWith("- "))) {
    return (
      <ul className="mt-2 space-y-2">
        {lines.map((line, index) => (
          <li key={index} className={`relative pl-5 ${size} ${tone}`}>
            <span aria-hidden="true" className="absolute left-0 top-[0.8em] h-px w-2.5 bg-accent" />
            {line.slice(2)}
          </li>
        ))}
      </ul>
    );
  }
  return <p className={`mt-2 ${size} ${tone}`}>{text}</p>;
}

function Section({ section, dark, lead = false }: {
  section: PortfolioSection;
  dark: boolean;
  lead?: boolean;
}) {
  return (
    <section data-study-entry className="entry-detail" aria-label={section.title}>
      <div className={`label-mono ${dark ? "text-[#ff4d6d]" : "text-accent"}`}>{section.title}</div>
      <Body text={section.body} dark={dark} lead={lead} />
    </section>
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
              data-study-entry
              type="button"
              onClick={() => onOpen(src)}
              aria-label={`${gallery.viewLarger} ${alt}`}
              style={{ flex: `${ratio} 1 0%`, aspectRatio: String(ratio) }}
              className="entry-media group/img min-w-0 overflow-hidden rounded-control border border-border bg-foreground transition-colors hover:border-accent"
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
}: {
  section: PortfolioSection;
  src: string;
  media: ProjectMediaItem[];
  onOpen: (src: string) => void;
  dark: boolean;
}) {
  const ratio = imageRatio(src);
  const alt = media.find((m) => m.src === src)?.alt ?? "";
  // Portrait images sit in a narrow column; landscape ones take half.
  const column = ratio < 1 ? "sm:grid-cols-[minmax(0,1fr)_16rem]" : "sm:grid-cols-2";
  return (
    <div
      className={`mt-8 grid items-start gap-6 border-t pt-7 ${column} ${dark ? "border-background/15" : "border-border"}`}
    >
      <Section section={section} dark={dark} />
      <button
        data-study-entry
        type="button"
        onClick={() => onOpen(src)}
        aria-label={`${gallery.viewLarger} ${alt}`}
        style={{ aspectRatio: String(ratio) }}
        className="entry-media group/img w-full overflow-hidden rounded-control border border-border bg-foreground transition-colors hover:border-accent"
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

/** The tallest the result image stands, so every study's block is one size. */
const RESULT_IMAGE_MAX_REM = 26;

/** The result: one spread on every study. The outcome leads as the chapter's
 *  statement with the reflection under a rule; the finished work stands
 *  beside them at its own shape, inside one fixed height. */
function ResultSpread({
  sections,
  src,
  caption,
  media,
  onOpen,
}: {
  sections: PortfolioSection[];
  src: string | undefined;
  caption?: string;
  media: ProjectMediaItem[];
  onOpen: (src: string) => void;
}) {
  const [outcome, ...rest] = sections;
  const ratio = src ? imageRatio(src) : 16 / 9;
  const alt = media.find((m) => m.src === src)?.alt ?? "";
  const writing = (
    <div className="min-w-0">
      {outcome && <Section section={outcome} dark lead />}
      {rest.map((section) => (
        <div key={section.title} className="mt-6 border-t border-background/15 pt-6">
          <Section section={section} dark />
        </div>
      ))}
    </div>
  );
  if (!src) return writing;
  return (
    <div className="grid items-start gap-7 md:grid-cols-2 md:gap-9 xl:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] xl:gap-10">
      {writing}
      <figure
        className="min-w-0 md:mt-1"
        style={{ width: `min(100%, ${(RESULT_IMAGE_MAX_REM * ratio).toFixed(2)}rem)` }}
      >
        <button
          data-study-entry
          type="button"
          onClick={() => onOpen(src)}
          aria-label={`${gallery.viewLarger} ${alt}`}
          style={{ aspectRatio: String(ratio) }}
          className="entry-media group/img block w-full overflow-hidden rounded-control border border-background/25 bg-foreground transition-colors hover:border-accent"
        >
          <ImageWithFallback
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-opacity group-hover/img:opacity-90"
          />
        </button>
        {caption && <figcaption className="mt-2 text-xs leading-relaxed text-background/60">{caption}</figcaption>}
      </figure>
    </div>
  );
}

function ChapterHeading({ number, title, dark }: {
  number: string;
  title: string;
  dark: boolean;
}) {

  return (
    <div data-study-entry className="entry-title chapter-heading flex items-baseline gap-4 lg:block">
      <div className={`font-[family-name:var(--font-headline)] text-5xl leading-none sm:text-6xl ${dark ? "text-[#ff4d6d]" : "text-accent"}`}>
        {number}
      </div>
      <h3 className="text-2xl sm:text-3xl lg:mt-4">{title}</h3>
    </div>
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
}: {
  number: string;
  title: string;
  sectionIds: readonly PortfolioSection["id"][];
  sections: PortfolioSection[];
  plan: StoryChapter | undefined;
  media: ProjectMediaItem[];
  onOpen: (src: string) => void;
  dark: boolean;
}) {
  const mine = sectionIds
    .map((id) => sections.find((section) => section.id === id))
    .filter((s): s is PortfolioSection => Boolean(s));
  if (mine.length === 0) return null;
  // With a feature image, the last section moves beside it. The result is
  // laid out as its own spread instead.
  const featured = plan?.feature && number !== "03" ? mine[mine.length - 1] : undefined;
  const above = featured ? mine.slice(0, -1) : mine;
  // The brief's first two sections pair up; everything else runs full width.
  const pairs = number === "01" && above.length >= 2;

  const result = number === "03";
  let body: ReactNode;
  if (result) {
    body = (
      <ResultSpread
        sections={above}
        src={plan?.images?.[0]}
        caption={plan?.caption}
        media={media}
        onOpen={onOpen}
      />
    );
  } else {
    body = (
      <>
        <div className={pairs ? "grid gap-6 sm:grid-cols-2" : "space-y-6"}>
          {above.slice(0, pairs ? 2 : above.length).map((section) => (
            <Section key={section.title} section={section} dark={dark} />
          ))}
        </div>
        {pairs &&
          above.slice(2).map((section) => (
            <div key={section.title} className="mt-6">
              <Section section={section} dark={dark} />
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
        <ChapterHeading number={number} title={title} dark={dark} />
      </div>
      <div className="min-w-0 px-6 pt-4 pb-8 sm:px-9 sm:py-8">
        {body}
        {!result && (
          <ImageRow srcs={plan?.images ?? []} media={media} onOpen={onOpen} caption={plan?.caption} dark={dark} />
        )}
        {featured && plan?.feature && (
          <Feature
            section={featured}
            src={plan.feature}
            media={media}
            onOpen={onOpen}
            dark={dark}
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
}: {
  project: PortfolioProject;
  onOpenImage: (src: string) => void;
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
