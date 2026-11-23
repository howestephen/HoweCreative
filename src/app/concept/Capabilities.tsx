import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion } from "motion/react";

import { portfolioProjects, type ProjectMediaItem } from "../data/portfolio";
import { home } from "../data/site-content.json";
import { posterUrl, srcSetFor } from "../lib/responsive-image";
import { useScrollReveal } from "../lib/scroll-reveal";

const { capabilities } = home;

function ProcessFrame({ media, label, result }: { media: ProjectMediaItem; label: string; result: boolean }) {
  const box = result ? "aspect-video md:h-full md:min-h-0" : "aspect-video";
  return (
    <figure className={result ? "col-span-2 flex min-w-0 flex-col md:col-start-2 md:col-span-1 md:row-start-1 md:row-span-2" : "min-w-0 md:col-start-1"}>
      <div className={`grid place-items-center overflow-hidden border border-border bg-foreground ${box}`}>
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
  const headingReveal = useScrollReveal();
  const project = portfolioProjects.find((item) => item.slug === selected.project);

  return (
    <section id="capabilities" className="scroll-mt-24 border-t border-border bg-card/60">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <div className="flex flex-col gap-5 border-b border-border pb-5 md:flex-row md:items-end md:justify-between">
          <motion.h2 {...headingReveal} id="capabilities-title" className="text-3xl md:text-4xl">{capabilities.heading}</motion.h2>
          <fieldset aria-labelledby="capabilities-title" className="flex min-w-0 flex-wrap gap-x-4 sm:gap-x-6">
            {capabilities.examples.map((example) => (
              <label key={example.project} className="relative cursor-pointer">
                <input type="radio" className="peer sr-only" name="practice-example" value={example.project}
                  checked={example === selected} onChange={() => setSelected(example)} aria-controls="practice-example" />
                <span className="inline-flex min-h-11 items-center border-b-2 border-transparent text-sm font-medium text-muted-foreground transition-colors hover:text-foreground peer-checked:border-accent peer-checked:text-foreground peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2">
                  {example.label}
                </span>
              </label>
            ))}
          </fieldset>
        </div>

        <div id="practice-example" role="region" aria-labelledby="practice-project">
          <div className="my-5 grid items-baseline gap-2 md:my-7 md:grid-cols-[1fr_2fr] md:gap-6">
            <h3 id="practice-project" className="text-2xl md:text-3xl">{project?.title}</h3>
            <p className="max-w-prose text-sm leading-relaxed text-muted-foreground md:text-base">{selected.caption}</p>
          </div>
          <div className="grid grid-cols-2 gap-x-3 gap-y-2 md:grid-cols-[1fr_2fr] md:gap-x-6">
            {selected.frames.map((frame, i) => {
              const media = project?.media?.find((item) => item.src === frame.src);
              return media && <ProcessFrame key={media.src} media={media} label={frame.label} result={i === 2} />;
            })}
          </div>
        </div>

        <details className="group mt-4 border-y border-border">
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 text-sm font-medium [&::-webkit-details-marker]:hidden">
            {capabilities.detailsLabel}
            <ChevronDown aria-hidden="true" className="size-4 text-accent group-open:rotate-180" />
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
