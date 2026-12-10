import { ArrowRight } from "lucide-react";

import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import type { PortfolioProject } from "../data/portfolio";
import { tagChip } from "./study-styles";

/** The card's width in each grid, so the right copy loads before the page's
 *  scripts have measured it. */
const CARD_SIZES = "(min-width: 62rem) 352px, (min-width: 40rem) 50vw, calc(100vw - 48px)";

/** The cover is also the opening plate for studies without a lead film. */
export function StudyCover({ project, decorative = false }: { project: PortfolioProject; decorative?: boolean }) {
  const cardImage = decorative ? project.cardImage : undefined;
  const image = cardImage ?? project.image;
  const detail = cardImage ? undefined : project.coverDetail;
  const imageAlt = (src: string) => {
    if (decorative) return "";
    return project.media?.find((item) => item.src === src.split("?")[0])?.alt ?? project.title;
  };

  return (
    <div className="study-cover relative aspect-video w-full overflow-hidden rounded-[inherit] bg-foreground" data-cover={project.slug} data-card-cover={cardImage ? true : undefined}>
      <div className="study-card-art absolute inset-0">
        {detail && (
          <ImageWithFallback
            className="cover-detail" src={detail} alt={imageAlt(detail)} sizes={decorative ? CARD_SIZES : undefined}
            loading={decorative ? "lazy" : "eager"} decoding="async"
          />
        )}
        <ImageWithFallback
          className={`cover-image block h-full w-full ${project.unlisted ? "object-contain" : "object-cover"}`}
          src={image} alt={imageAlt(image)} sizes={decorative ? CARD_SIZES : undefined}
          loading={decorative ? "lazy" : "eager"} decoding="async"
        />
      </div>
    </div>
  );
}

export function StudyCard({ project, onOpen, cardRef }: {
  project: PortfolioProject;
  onOpen: () => void;
  cardRef: (element: HTMLButtonElement | null) => void;
}) {
  const captionId = `card-${project.slug}`;
  return (
    <li data-work-card className="min-w-0">
      <button
        ref={cardRef} type="button" onClick={onOpen} aria-haspopup="dialog"
        aria-labelledby={`${captionId}-title`}
        aria-describedby={`${captionId}-teaser ${captionId}-disciplines`}
        className="entry-card study-card flex h-full w-full flex-col overflow-hidden rounded-panel border border-border bg-card text-left transition-colors hover:border-accent"
      >
        {/* One block: the cover, then the caption inside the same border. */}
        <div className="rounded-none">
          <StudyCover project={project} decorative />
        </div>
        <div className="flex flex-1 flex-col p-4 sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <h3 id={`${captionId}-title`} className="min-w-0 text-pretty text-2xl leading-[1.12]">
              {project.title}
            </h3>
            <ArrowRight aria-hidden="true" className="study-card-arrow mt-[.35em] size-4 shrink-0 text-accent" />
          </div>
          <p id={`${captionId}-teaser`} className="work-summary mt-2 max-w-[51ch] text-[15px] leading-relaxed text-muted-foreground">
            {project.shortDescription}
          </p>
          <p id={`${captionId}-disciplines`} className="mt-auto grid auto-rows-fr grid-cols-2 gap-1.5 pt-4">
            {project.disciplines?.map((discipline, index) => (
              <span key={discipline} className={`${tagChip()} flex min-w-0 items-center justify-center text-center`}>
                {index > 0 && <span className="sr-only">, </span>}{discipline}
              </span>
            ))}
          </p>
        </div>
      </button>
    </li>
  );
}
