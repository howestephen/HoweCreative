import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { HomeSectionTitle } from "../components/HomeSectionTitle";
import { home } from "../data/site-content.json";
import { CAREER_START, yearsSince } from "../lib/tenure";

const { experience } = home;
const RECENT_ROLE_COUNT = 3;

export function Experience() {
  const [showAllRoles, setShowAllRoles] = useState(false);
  const visibleRoles = showAllRoles ? experience.roles : experience.roles.slice(0, RECENT_ROLE_COUNT);
  const tenure = experience.tenure.replace("{years}", String(yearsSince(CAREER_START)));

  return (
    <section id="method" aria-labelledby="experience-heading" className="scroll-mt-24">
      <div className="page-frame section-space">
        <div id="experience" className="scroll-mt-24">
          <HomeSectionTitle id="experience-heading" title={experience.heading} />
          <p className="mt-3 text-base text-muted-foreground">{tenure}</p>
        </div>

        <div className="mt-8 grid items-start gap-12 sm:mt-10 lg:grid-cols-3 lg:gap-6">
          <div className="min-w-0 lg:col-span-2 lg:pr-8">
            <ol id="career-roles" className="border-t border-border">
              {visibleRoles.map((entry) => (
                <li key={entry.role} data-home-entry className="entry-detail career-row">
                  <span className="meta-mono pt-1 text-accent">{entry.years}</span>
                  <div>
                    <h3 className="text-balance text-xl leading-snug">{entry.role}</h3>
                    <p className="mt-1.5 max-w-prose text-sm leading-relaxed text-muted-foreground">{entry.note}</p>
                  </div>
                </li>
              ))}
            </ol>
            {experience.roles.length > RECENT_ROLE_COUNT && (
              <button
                type="button"
                aria-controls="career-roles"
                aria-expanded={showAllRoles}
                onClick={() => setShowAllRoles((value) => !value)}
                className="action-link w-full justify-between py-3"
              >
                {showAllRoles ? experience.showRecent : experience.showEarlier.replace("{count}", String(experience.roles.length - RECENT_ROLE_COUNT))}
                {showAllRoles ? <Minus aria-hidden="true" className="size-4" /> : <Plus aria-hidden="true" className="size-4" />}
              </button>
            )}
          </div>

          <div id="education" className="scroll-mt-24 border-t border-border pt-5">
            <h3 className="mb-5 text-2xl leading-tight">{experience.educationHeading}</h3>
            <div className="space-y-4">
              {experience.qualifications.map((item) => (
                <details key={item.title} className="group border-b border-border pb-4">
                  <summary className="flex min-h-11 cursor-pointer list-none items-start justify-between gap-3 [&::-webkit-details-marker]:hidden">
                    <span>
                      <span className="meta-mono text-muted-foreground">{item.year}</span>
                      <span className="mt-1 block text-balance font-medium leading-snug">{item.title}</span>
                      <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{item.institution}</span>
                    </span>
                    <Plus aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent group-open:rotate-45" />
                  </summary>
                  <p className="mt-3 max-w-prose text-sm leading-relaxed text-foreground">{item.detail}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
