import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { HomeSectionTitle } from "../components/HomeSectionTitle";
import { home } from "../data/site-content.json";
import { CAREER_START, yearsSince } from "../lib/tenure";

const { experience } = home;
const RECENT_ROLE_COUNT = 3;
// Newest first, like the roles above.
const qualifications = [...experience.qualifications].sort((a, b) => Number(b.year) - Number(a.year));

function Row({ years, title, sub, note }: { years: string; title: string; sub?: string; note: string }) {
  return (
    <li data-home-entry>
      <div className="entry-row career-row">
        <span className="meta-mono pt-1 text-accent">{years}</span>
        <div>
          <h3 className="text-balance text-xl leading-snug">{title}</h3>
          {sub && <p className="mt-1 text-sm text-muted-foreground">{sub}</p>}
        </div>
        <p className="max-w-prose text-[15px] leading-relaxed text-muted-foreground">{note}</p>
      </div>
    </li>
  );
}

export function Experience() {
  const [showAllRoles, setShowAllRoles] = useState(false);
  const visibleRoles = showAllRoles ? experience.roles : experience.roles.slice(0, RECENT_ROLE_COUNT);
  const tenure = experience.tenure.replace("{years}", String(yearsSince(CAREER_START)));

  return (
    <section id="method" aria-labelledby="experience-heading" className="scroll-mt-24">
      <div className="page-frame section-space">
        <div id="experience" className="scroll-mt-24">
          <HomeSectionTitle id="experience-heading" title={experience.heading} />
          {/* The built page may be a year behind the browser's count each May; keep its text, not redraw the page. */}
          <div data-home-entry className="entry-detail"><p suppressHydrationWarning className="section-lede">{tenure}</p></div>
        </div>

        <ol id="career-roles" className="career-list">
          {visibleRoles.map((entry) => (
            <Row key={`${entry.role} ${entry.company}`} years={entry.years} title={entry.role} sub={entry.company} note={entry.note} />
          ))}
        </ol>
        {experience.roles.length > RECENT_ROLE_COUNT && (
          <button
            type="button"
            aria-controls="career-roles"
            aria-expanded={showAllRoles}
            onClick={() => setShowAllRoles((value) => !value)}
            className="action-secondary mt-4"
          >
            {showAllRoles ? experience.showRecent : experience.showEarlier.replace("{count}", String(experience.roles.length - RECENT_ROLE_COUNT))}
            {showAllRoles ? <Minus aria-hidden="true" className="size-4" /> : <Plus aria-hidden="true" className="size-4" />}
          </button>
        )}

        <div id="education" className="scroll-mt-24">
          <h3 className="career-subheading">{experience.educationHeading}</h3>
          <ul className="career-list">
            {qualifications.map((item) => (
              <Row key={item.title} years={item.year} title={item.title} sub={item.institution} note={item.detail} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
