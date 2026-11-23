import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { HomeSectionTitle } from "../components/HomeSectionTitle";
import { home } from "../data/site-content.json";


const { experience } = home;

const RECENT_ROLE_COUNT = 3;

export function Experience() {
  const [showAllRoles, setShowAllRoles] = useState(false);
  const visibleRoles = showAllRoles ? experience.roles : experience.roles.slice(0, RECENT_ROLE_COUNT);

  return (
    <section id="method" aria-labelledby="experience-heading" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl section-space px-6">
        <div id="experience" className="scroll-mt-24">
          <div className="mb-8 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
            <HomeSectionTitle id="experience-heading" title={experience.heading} />
            <span className="meta-mono text-muted-foreground">
              {experience.period}
            </span>
          </div>
          <div className="space-y-0">
            {visibleRoles.map((entry) => (
              <div
                key={entry.role}
                data-home-entry className="entry-detail grid gap-1 border-b border-border py-4 md:grid-cols-[7rem_1fr_1fr] md:gap-6"
              >
                <span className="meta-mono text-accent">{entry.years}</span>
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
              className="action-secondary mt-5"
            >
              {showAllRoles ? (
                <>
                  <Minus className="h-3 w-3 text-accent" /> {experience.showRecent}
                </>
              ) : (
                <>
                  <Plus className="h-3 w-3 text-accent" /> {experience.showEarlier.replace("{count}", String(experience.roles.length - RECENT_ROLE_COUNT))}
                </>
              )}
            </button>
          )}

        </div>

        <div id="education" className="mt-12 scroll-mt-24 md:mt-14">
          <h3 data-home-entry className="mb-5 text-2xl"><span className="home-line">{experience.educationHeading}</span></h3>
          <div className="grid gap-6 md:grid-cols-2">
            {experience.qualifications.map((item) => (
              <div key={item.title} className="rounded-panel bg-card p-5 md:p-6">
                <div className="flex items-baseline justify-between gap-3">
                  <h4 className="text-lg leading-snug text-foreground">{item.title}</h4>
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
