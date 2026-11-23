import { useState } from "react";
import { CAREER_START, UNCX_END, UNCX_START, tenureSince, yearsSince } from "../lib/tenure";
import { Minus, Plus } from "lucide-react";
import { HomeSectionTitle } from "../components/HomeSectionTitle";
import { home } from "../data/site-content.json";


const { experience, hero } = home;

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

const RECENT_ROLE_COUNT = 3;

export function Experience() {
  const [showAllRoles, setShowAllRoles] = useState(false);
  const metrics = buildMetrics();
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
          <dl className="mb-4 grid grid-cols-2 gap-6 border-y border-border py-6 sm:grid-cols-4">
            {metrics.map((metric) => (
              <div key={metric.label} data-home-entry className="entry-detail flex flex-col">
                <dt className="label-mono leading-tight text-muted-foreground">
                  {metric.label}
                </dt>
                <dd className="headline-font order-first mb-1 whitespace-nowrap text-xl leading-none text-foreground md:text-2xl">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>
          <div>
            {visibleRoles.map((entry) => (
              <div
                key={entry.role}
                data-home-entry className="entry-detail career-row"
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
              className="action-link mt-2"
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
          <div className="border-t border-border">
            {experience.qualifications.map((item) => (
              <div key={item.title} className="career-row">
                <span className="meta-mono text-muted-foreground">{item.year}</span>
                <div>
                  <h4 className="text-lg leading-snug text-foreground">{item.title}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.institution}</p>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
