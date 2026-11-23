import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { motion } from "motion/react";
import { home } from "../data/site-content.json";
import { useScrollReveal } from "../lib/scroll-reveal";

import { CAREER_START, yearsSince } from "../lib/tenure";

const { experience } = home;

const RECENT_ROLE_COUNT = 3;

export function Experience() {
  const headingReveal = useScrollReveal();
  const [showAllRoles, setShowAllRoles] = useState(false);
  const visibleRoles = showAllRoles ? experience.roles : experience.roles.slice(0, RECENT_ROLE_COUNT);

  return (
    <section id="method" aria-labelledby="experience-heading" className="scroll-mt-24 border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <div id="experience" className="scroll-mt-24">
          <div className="mb-8 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
            <motion.h2 id="experience-heading" {...headingReveal} className="text-3xl md:text-4xl">{experience.heading}</motion.h2>
            <span className="label-mono text-accent">
              {experience.period} · {yearsSince(CAREER_START)} {experience.yearsUnit}
            </span>
          </div>
          <div className="space-y-0">
            {visibleRoles.map((entry) => (
              <div
                key={entry.role}
                className="grid gap-1 border-b border-border py-4 md:grid-cols-[7rem_1fr_1fr] md:gap-6"
              >
                <span className="meta-mono text-muted-foreground">{entry.years}</span>
                <span className="font-medium text-foreground">{entry.role}</span>
                <span className="text-sm text-muted-foreground">{entry.note}</span>
              </div>
            ))}
          </div>

          {experience.roles.length > RECENT_ROLE_COUNT && (
            <button
              type="button"
              onClick={() => setShowAllRoles((value) => !value)}
              aria-expanded={showAllRoles}
              className="mt-5 inline-flex min-h-11 items-center gap-2 border border-foreground/25 px-4 py-2.5 label-mono text-foreground transition-colors hover:border-foreground hover:text-accent"
            >
              {showAllRoles ? (
                <>
                  <Minus className="h-3 w-3" /> {experience.showRecent}
                </>
              ) : (
                <>
                  <Plus className="h-3 w-3" /> {experience.showEarlier.replace("{count}", String(experience.roles.length - RECENT_ROLE_COUNT))}
                </>
              )}
            </button>
          )}

        </div>

        <div id="education" className="mt-20 scroll-mt-24 border-t border-border pt-14">
          <div className="mb-8 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
            <h2 className="text-3xl md:text-4xl">{experience.educationHeading}</h2>
            <span className="label-mono text-muted-foreground">
              {experience.educationKicker}
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {experience.qualifications.map((item) => (
              <div key={item.title} className="border-l-2 border-accent pl-4">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-lg leading-snug text-foreground">{item.title}</h3>
                  <span className="shrink-0 meta-mono text-muted-foreground">
                    {item.year}
                  </span>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.institution}</p>
                <p className="mt-2 text-sm leading-relaxed text-foreground/90">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
