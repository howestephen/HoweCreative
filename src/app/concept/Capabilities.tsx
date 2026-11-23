import { useState } from "react";
import { ChevronDown } from "lucide-react";

import { portfolioProjects, type ProjectMediaItem } from "../data/portfolio";
import { home } from "../data/site-content.json";
import { posterUrl, srcSetFor } from "../lib/responsive-image";

const { capabilities } = home;

function ProcessFrame({ media, label, result }: { media: ProjectMediaItem; label: string; result: boolean }) {
  const box = result ? "aspect-video md:h-full md:min-h-0" : "aspect-video";
  return (
    <figure className={result ? "col-span-2 flex min-w-0 flex-col md:col-start-2 md:col-span-1 md:row-start-1 md:row-span-2" : "min-w-0 md:col-start-1"}>
      <div className={`process-figure grid place-items-center overflow-hidden rounded-control bg-foreground ${box}`}>
        {media.type === "video" ? (
          <video className="block h-full w-full object-contain" src={media.src} poster={posterUrl(media.poster, 960)}
            controls playsInline preload="none" aria-label={media.alt}>
            {media.captions && <track src={media.captions} kind="captions" srcLang="en" default />}
          </video>
        ) : (
          <img className="block h-full min-h-0 w-full object-contain" src={media.src} srcSet={srcSetFor(media.src)}
            sizes={result ? "(min-width: 1152px) 720px, (min-width: 768px) 63vw, 100vw" : "(min-width: 1152px) 350px, (min-width: 768px) 31vw, 45vw"}
            alt={media.alt ?? label} loading="lazy" />
        )}
      </div>
      <figcaption className="meta-mono py-2 text-muted-foreground">{label}</figcaption>
    </figure>
  );
}

export function Capabilities() {
  const [selected, setSelected] = useState(capabilities.examples[0]);
  const project = portfolioProjects.find((item) => item.slug === selected.project);

  return (
    <section id="capabilities" className="scroll-mt-20 bg-card/60">
      <div className="mx-auto max-w-6xl px-6 pb-16 pt-10 md:pb-24 md:pt-16">
        <div className="flex flex-col gap-4 pb-5 md:flex-row md:items-end md:justify-between">
          <h2 data-home-entry id="capabilities-title" className="home-section-title"><span className="home-line">{capabilities.heading}</span></h2>
          <fieldset aria-labelledby="capabilities-title" className="inline-flex w-fit max-w-full min-w-0 flex-wrap items-stretch rounded-control bg-linen p-1">
            {capabilities.examples.map((example) => (
              <label key={example.project} className="relative flex flex-1 cursor-pointer">
                <input type="radio" className="peer sr-only" name="practice-example" value={example.project}
                  checked={example === selected} onChange={() => setSelected(example)} aria-controls="practice-example" />
                <span className="inline-flex min-h-11 w-full items-center justify-center rounded-[.45rem] px-2 text-center text-sm font-medium leading-tight text-muted-foreground transition-colors hover:text-foreground peer-checked:bg-card peer-checked:text-foreground peer-checked:ring-1 peer-checked:ring-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 sm:px-4 sm:whitespace-nowrap">
                  {example.label}
                </span>
              </label>
            ))}
          </fieldset>
        </div>

        <div className="rounded-panel bg-linen p-3 sm:p-5 md:p-6" id="practice-example" role="region" aria-labelledby="practice-project">
          <div className="grid grid-cols-2 gap-x-3 gap-y-2 md:grid-cols-[1fr_2fr] md:gap-x-6">
            {selected.frames.map((frame, i) => {
              const media = project?.media?.find((item) => item.src === frame.src);
              return media && <ProcessFrame key={media.src} media={media} label={frame.label} result={i === 2} />;
            })}
          </div>
          <div className="mt-3 flex max-w-4xl flex-col gap-1 sm:mt-4 sm:flex-row sm:items-baseline sm:gap-4">
            <h3 id="practice-project" className="shrink-0 text-lg">{project?.title}</h3>
            <p className="max-w-prose text-sm leading-relaxed text-muted-foreground">{selected.caption}</p>
          </div>
        </div>

        <details className="group mt-3">
          <summary className="flex min-h-12 cursor-pointer list-none items-center w-fit gap-3 py-3 text-sm font-medium [&::-webkit-details-marker]:hidden">
            {capabilities.detailsLabel}
            <ChevronDown aria-hidden="true" className="size-4 text-muted-foreground group-open:rotate-180" />
          </summary>
          <div className="border-t border-border py-5">
            <p className="mb-6 max-w-prose text-sm leading-relaxed">{capabilities.introduction}</p>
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
