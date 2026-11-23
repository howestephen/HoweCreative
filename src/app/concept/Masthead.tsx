import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

import { siteProfile } from "../data/portfolio";
import { scrollToSection } from "../lib/navigation-scroll";
import { useScrollReveal } from "../lib/scroll-reveal";
import { CAREER_START, UNCX_END, UNCX_START, tenureSince, yearsSince } from "../lib/tenure";
import { PlotterMark } from "./PlotterMark";

// Every figure names where it came from: a stat with no employer attached
// reads like current work, which is misleading across a 21-year career.
// The two duration figures are computed from real dates: the career figure
// keeps counting, the UNCX one is fixed by the role's end date.
function buildMetrics() {
  const now = new Date();
  return [
    { value: `${yearsSince(CAREER_START, now)} yrs`, label: "in design & tech" },
    { value: tenureSince(UNCX_START, UNCX_END), label: "lead designer, UNCX" },
    { value: "30", label: "games at Switch Studios" },
    { value: "200+", label: "videos at UNCX" },
  ] as const;
}

export function Masthead() {
  const metrics = buildMetrics();
  const metricsReveal = useScrollReveal();

  return (
    <section id="top" className="mx-auto max-w-6xl scroll-mt-24 px-6 pb-16 pt-28 md:pb-24 md:pt-36">
      <div className="grid items-stretch gap-12 lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-8 lg:col-span-7">
          <div className="masthead-intro flex flex-col gap-7">
            <div>
              <span className="inline-flex items-center gap-2 border border-border bg-card px-3 py-1.5 label-mono text-muted-foreground">
                <span className="h-1.5 w-1.5 motion-safe:animate-pulse rounded-full bg-accent" />
                Open to roles &amp; contracts - remote,&nbsp;UK
              </span>
            </div>

            <h1 className="text-[clamp(2.6rem,6.4vw,5rem)] leading-[1.04] max-[359px]:text-[2.25rem] sm:max-w-[14ch]">
              <span className="masthead-line"><span>I turn complex</span></span>{" "}
              <span className="masthead-line"><span>briefs into</span></span>{" "}
              <span className="masthead-line text-accent">
                <span><em className="italic">creative work</em>.</span>
              </span>
            </h1>

            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
              Stephen Howe - Creative Technologist. I combine design, motion, 3D and
              AI-assisted development to explore ideas, build prototypes and bring them to life.
            </p>

            <div className="masthead-actions flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  const contact = document.getElementById("contact");
                  if (contact) scrollToSection(contact);
                }}
                className="press-feedback inline-flex items-center gap-2 bg-accent px-6 py-3.5 text-sm font-medium text-accent-foreground hover:bg-accent-hover"
              >
                Get in touch
              </a>
              <a
                href="/cv"
                className="press-feedback inline-flex items-center gap-2 border border-foreground/25 px-6 py-3.5 text-sm font-medium text-foreground hover:border-foreground"
              >
                View CV
              </a>
              <span className="flex items-center gap-4 sm:pl-2">
                <a
                  href={siteProfile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-1 meta-mono text-muted-foreground transition-colors hover:text-accent"
                >
                  LinkedIn <ArrowUpRight className="h-3 w-3" />
                </a>
                <a
                  href={siteProfile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-1 meta-mono text-muted-foreground transition-colors hover:text-accent"
                >
                  GitHub <ArrowUpRight className="h-3 w-3" />
                </a>
              </span>
            </div>
          </div>

          <motion.dl {...metricsReveal} className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-border pt-6 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 xl:gap-x-4">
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
          </motion.dl>
        </div>

        <div className="min-h-[340px] lg:col-span-5 lg:min-h-0">
          <PlotterMark />
        </div>
      </div>
    </section>
  );
}
