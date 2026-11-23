import { ArrowUpRight } from "lucide-react";

import { home, profile, shared } from "../data/site-content.json";
import { scrollToSection } from "../lib/navigation-scroll";
import { CAREER_START, UNCX_END, UNCX_START, tenureSince, yearsSince } from "../lib/tenure";
import { PlotterMark } from "./PlotterMark";

const { hero } = home;

// Every figure names where it came from: a stat with no employer attached
// reads like current work, which is misleading across a 21-year career.
// The two duration figures are computed from real dates: the career figure
// keeps counting, the UNCX one is fixed by the role's end date.
function buildMetrics() {
  const now = new Date();
  return [
    { value: `${yearsSince(CAREER_START, now)} ${hero.metrics.yearsUnit}`, label: hero.metrics.career },
    { value: tenureSince(UNCX_START, UNCX_END), label: hero.metrics.uncxTenure },
    hero.metrics.games,
    hero.metrics.videos,
  ] as const;
}

export function Masthead() {
  const metrics = buildMetrics();

  return (
    <section id="top" className="mx-auto max-w-6xl scroll-mt-24 px-6 pb-12 pt-24 md:pb-20 md:pt-32">
      <div className="grid items-stretch gap-7 lg:gap-12 lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-8 lg:col-span-7">
          <div className="masthead-intro flex flex-col gap-7">
            <div>
              <span className="inline-flex items-center gap-2 label-mono text-muted-foreground">
                <span className="h-1.5 w-1.5 motion-safe:animate-pulse rounded-full bg-accent" />
                {hero.availability}
              </span>
            </div>

            <h1 data-home-entry className="text-[clamp(2.6rem,6.4vw,5rem)] leading-[1.04] max-[359px]:text-[2.25rem]">
              <span className="masthead-line"><span className="home-line">{hero.headline.firstLine}</span></span>{" "}
              <span className="masthead-line"><span className="home-line">{hero.headline.secondLine}</span></span>{" "}
              <span className="masthead-line text-accent">
                <span className="home-line"><em className="italic">{hero.headline.accent}</em>{hero.headline.punctuation}</span>
              </span>
            </h1>

            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
              {hero.introduction}
            </p>

            <div className="masthead-actions flex flex-wrap items-center gap-3">
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  const work = document.getElementById("work");
                  if (work) scrollToSection(work);
                }}
                className="press-feedback inline-flex min-h-11 items-center rounded-control gap-2 bg-accent px-6 py-3.5 text-sm font-medium text-accent-foreground hover:bg-accent-hover"
              >
                {home.work.heading}
              </a>
              <a
                href="/cv"
                className="press-feedback inline-flex min-h-11 items-center rounded-control gap-2 border border-foreground/25 px-6 py-3.5 text-sm font-medium text-foreground hover:border-foreground"
              >
                {hero.cvButton}
              </a>
              <span className="flex items-center gap-4 sm:pl-2">
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-1 meta-mono text-muted-foreground transition-colors hover:text-accent"
                >
                  {shared.linkedin} <ArrowUpRight className="h-3 w-3" />
                </a>
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-1 meta-mono text-muted-foreground transition-colors hover:text-accent"
                >
                  {shared.github} <ArrowUpRight className="h-3 w-3" />
                </a>
              </span>
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-border pt-6 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 xl:gap-x-4">
            {metrics.map((metric) => (
              <div key={metric.label} className="flex flex-col">
                <dt className="flex-1 label-mono leading-tight text-muted-foreground">
                  {metric.label}
                </dt>
                <dd className="headline-font mt-1 whitespace-nowrap text-xl leading-none text-foreground md:text-2xl">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="min-h-[220px] lg:col-span-5 lg:min-h-0">
          <PlotterMark />
        </div>
      </div>
    </section>
  );
}
