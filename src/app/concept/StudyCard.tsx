import { ArrowRight } from "lucide-react";

import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import type { PortfolioProject } from "../data/portfolio";

/** The cover is also the opening plate for studies without a lead film. */
export function StudyCover({ project, decorative = false }: { project: PortfolioProject; decorative?: boolean }) {
  const imageAlt = (src: string) => {
    if (decorative) return "";
    return project.media?.find((item) => item.src === src.split("?")[0])?.alt ?? project.title;
  };

  return (
    <div className="study-cover relative aspect-video w-full overflow-hidden rounded-[inherit] bg-foreground" data-cover={project.slug}>
      <div className="study-card-art absolute inset-0">
        {project.coverDetail && (
          <ImageWithFallback
            className="cover-detail" src={project.coverDetail} alt={imageAlt(project.coverDetail)}
            loading={decorative ? "lazy" : "eager"} decoding="async"
          />
        )}
        <ImageWithFallback
          className={`cover-image block h-full w-full ${project.unlisted ? "object-contain" : "object-cover"}`}
          src={project.image} alt={imageAlt(project.image)}
          loading={decorative ? "lazy" : "eager"} decoding="async"
        />
      </div>
    </div>
  );
}

export function StudyCard({ project, lead, onOpen, cardRef }: {
  project: PortfolioProject;
  lead: boolean;
  onOpen: () => void;
  cardRef: (element: HTMLButtonElement | null) => void;
}) {
  const captionId = `card-${project.slug}`;
  return (
    <li className={lead ? "min-w-0 sm:col-span-2 lg:row-span-2" : "min-w-0"}>
      <button
        ref={cardRef} type="button" onClick={onOpen} aria-haspopup="dialog"
        aria-labelledby={`${captionId}-title`}
        aria-describedby={`${captionId}-teaser ${captionId}-disciplines`}
        className={`study-card block w-full text-left${lead ? " study-card--lead" : ""}`}
      >
        <div className="overflow-hidden rounded-control">
          <StudyCover project={project} decorative />
        </div>
        <div data-home-entry className="entry-detail pt-3.5 sm:pt-4">
          <div className="flex items-start justify-between gap-3">
            <h3 id={`${captionId}-title`} className={`min-w-0 text-pretty leading-[1.12] ${lead ? "text-3xl lg:text-[2.75rem]" : "text-2xl"}`}>
              {project.title}
            </h3>
            <ArrowRight aria-hidden="true" className="study-card-arrow mt-[.35em] size-4 shrink-0 text-accent" />
          </div>
          <p id={`${captionId}-teaser`} className="work-summary mt-2 max-w-[51ch] text-[15px] leading-relaxed text-muted-foreground">
            {project.shortDescription}
          </p>
          <p id={`${captionId}-disciplines`} className="work-disciplines mt-2.5 flex flex-wrap items-baseline gap-x-3.5 gap-y-0.5 overflow-hidden text-[13px] font-medium leading-relaxed text-secondary">
            {project.disciplines?.map((discipline, index) => (
              <span key={discipline} className="relative">
                {index > 0 && <><span className="sr-only">, </span><span aria-hidden="true" className="absolute -left-[.55rem] text-muted-foreground">·</span></>}
                {discipline}
              </span>
            ))}
          </p>
        </div>
      </button>
    </li>
  );
}
