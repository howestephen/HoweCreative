import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { motion } from "motion/react";
import { home } from "../data/site-content.json";
import { useScrollReveal } from "../lib/scroll-reveal";

import { CAREER_START, yearsSince } from "../lib/tenure";

const { method } = home;

const RECENT_ROLE_COUNT = 3;

export function Method() {
  const headingReveal = useScrollReveal();
  const principleReveal = useScrollReveal(8, 0.65, 0.26);
  const [showAllRoles, setShowAllRoles] = useState(false);
  const visibleExperience = showAllRoles ? method.experience : method.experience.slice(0, RECENT_ROLE_COUNT);

  return (
    <section id="method" className="scroll-mt-24 border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <div className="mb-12 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <motion.h2 {...headingReveal} className="text-3xl md:text-4xl">{method.heading}</motion.h2>
          <span className="label-mono text-muted-foreground">
            {method.kicker}
          </span>
        </div>

        <div className="grid gap-10 md:grid-cols-3">
          {method.principles.map((principle, i) => (
            <motion.div
              key={principle.index}
              {...principleReveal}
              transition={{ ...principleReveal.transition, delay: i === 0 ? 0 : i === 1 ? 0.05 : 0.08 }}
            >
              <div className="mb-3 label-mono text-accent">
                {principle.index}
              </div>
              <h3 className="mb-3 text-xl">{principle.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{principle.body}</p>
            </motion.div>
          ))}
        </div>

        <div id="experience" className="mt-20 scroll-mt-24 border-t border-border pt-14">
          <div className="mb-8 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
            <motion.h2 {...headingReveal} className="text-3xl md:text-4xl">{method.experienceHeading}</motion.h2>
            <span className="label-mono text-accent">
              {method.experiencePeriod} · {yearsSince(CAREER_START)} {method.yearsUnit}
            </span>
          </div>
          <div className="space-y-0">
            {visibleExperience.map((entry) => (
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

          {method.experience.length > RECENT_ROLE_COUNT && (
            <button
              type="button"
              onClick={() => setShowAllRoles((value) => !value)}
              aria-expanded={showAllRoles}
              className="mt-5 inline-flex min-h-11 items-center gap-2 border border-foreground/25 px-4 py-2.5 label-mono text-foreground transition-colors hover:border-foreground hover:text-accent"
            >
              {showAllRoles ? (
                <>
                  <Minus className="h-3 w-3" /> {method.showRecent}
                </>
              ) : (
                <>
                  <Plus className="h-3 w-3" /> {method.showEarlier.replace("{count}", String(method.experience.length - RECENT_ROLE_COUNT))}
                </>
              )}
            </button>
          )}

        </div>

        <div id="education" className="mt-20 scroll-mt-24 border-t border-border pt-14">
          <div className="mb-8 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
            <h2 className="text-3xl md:text-4xl">{method.educationHeading}</h2>
            <span className="label-mono text-muted-foreground">
              {method.educationKicker}
            </span>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {method.qualifications.map((item) => (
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
