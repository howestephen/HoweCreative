import { useState } from "react";
import { ChevronDown } from "lucide-react";

import { HomeSectionTitle } from "../components/HomeSectionTitle";
import { portfolioProjects, type ProjectMediaItem } from "../data/portfolio";
import { home } from "../data/site-content.json";
import { imageVariants, posterUrl, srcSetFor } from "../lib/responsive-image";

const { capabilities } = home;

function ProcessFrame({ media, label }: { media: ProjectMediaItem; label: string }) {
  const size = imageVariants(media.poster ?? media.src);
  const mediaClass = "process-figure block h-auto w-full rounded-control";
  return (
    <figure className="min-w-0">
      {media.type === "video" ? (
        <video
          className={mediaClass}
          src={media.src}
          poster={posterUrl(media.poster, 960)}
          width={size?.w}
          height={size?.h}
          controls
          playsInline
          preload="none"
          aria-label={media.alt}
        >
          {media.captions && <track src={media.captions} kind="captions" srcLang="en" default />}
        </video>
      ) : (
        <div className="practice-still overflow-hidden rounded-control">
          <img
            className={mediaClass}
            src={media.src}
            srcSet={srcSetFor(media.src)}
            sizes="auto, (min-width: 1152px) 720px, (min-width: 768px) 65vw, 100vw"
            width={size?.w}
            height={size?.h}
            alt={media.alt ?? label}
            loading="lazy"
          />
        </div>
      )}
      <figcaption className="meta-mono pt-2 text-muted-foreground">{label}</figcaption>
    </figure>
  );
}

export function Capabilities() {
  const [selected, setSelected] = useState(capabilities.examples[0]);
  const project = portfolioProjects.find((item) => item.slug === selected.project);

  return (
    <section id="capabilities" className="scroll-mt-14 bg-linen">
      <div className="mx-auto max-w-6xl section-space px-6">
        <HomeSectionTitle id="capabilities-title" title={capabilities.heading} accentFirst className="mb-6 md:mb-8" />
        <div id="practice-example" role="region" aria-labelledby="practice-project" className="grid items-start gap-6 lg:grid-cols-3">
          <div className="min-w-0">
            <fieldset aria-labelledby="capabilities-title" className="inline-flex w-fit max-w-full min-w-0 flex-wrap items-stretch rounded-control bg-card p-1">
              {capabilities.examples.map((example) => (
                <label key={example.project} className="relative flex flex-1 cursor-pointer">
                  <input type="radio" className="peer sr-only" name="practice-example" value={example.project}
                    checked={example === selected} onChange={() => setSelected(example)} aria-controls="practice-description practice-frames" />
                  <span className="inline-flex min-h-11 w-full items-center justify-center rounded-control px-2 text-center text-sm font-medium leading-tight text-muted-foreground transition-colors hover:text-foreground peer-checked:bg-card peer-checked:text-foreground peer-checked:ring-1 peer-checked:ring-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 sm:px-3">
                    {example.label}
                  </span>
                </label>
              ))}
            </fieldset>
            <div id="practice-description" className="mt-4 flex max-w-prose flex-col gap-1.5">
              <h3 id="practice-project" className="shrink-0 text-lg">{project?.title}</h3>
              <p className="max-w-prose text-sm leading-relaxed text-muted-foreground">{selected.caption}</p>
            </div>
          </div>
          <div id="practice-frames" className="practice-frames lg:col-span-2" data-project={selected.project}>
            {selected.frames.map((frame) => {
              const media = project?.media?.find((item) => item.src === frame.src);
              return media && <ProcessFrame key={media.src} media={media} label={frame.label} />;
            })}
          </div>
        </div>

        <details className="group mt-7 border-t border-border">
          <summary className="flex min-h-12 cursor-pointer list-none items-center w-fit gap-3 py-3 text-sm font-medium [&::-webkit-details-marker]:hidden">
            {capabilities.detailsLabel}
            <ChevronDown aria-hidden="true" className="size-4 text-muted-foreground group-open:rotate-180" />
          </summary>
          <div className="border-t border-border py-5">
            <div className="grid gap-6 lg:grid-cols-3">
              {capabilities.practices.map((practice) => (
                <div key={practice.title}>
                  <h3 className="mb-2 text-xl">{practice.title}</h3>
                  <ul className="list-disc space-y-1 pl-4 text-sm leading-relaxed text-muted-foreground marker:text-accent">
                    {practice.points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                  <p className="meta-mono mt-3">{practice.tools}</p>
                </div>
              ))}
            </div>
          </div>
        </details>
      </div>
    </section>
  );
}
