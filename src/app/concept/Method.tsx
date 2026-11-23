import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { motion } from "motion/react";
import { useScrollReveal } from "../lib/scroll-reveal";

import { CAREER_START, yearsSince } from "../lib/tenure";

const PRINCIPLES = [
  {
    index: "01",
    title: "Make the idea testable",
    body: "I start with what the work needs to achieve. Then I give the team something to react to, whether that's a visual treatment, a prototype or a first edit.",
  },
  {
    index: "02",
    title: "Make decisions early",
    body: "I surface trade-offs while there's still time to act on them. That could mean testing a shot before production or prototyping a feature before the team commits to a build.",
  },
  {
    index: "03",
    title: "Make it easy to carry on",
    body: "I leave teams with files they can pick up, whether that's a Figma library, an After Effects template or a working prototype with a clear handover.",
  },
] as const;

const EXPERIENCE = [
  {
    years: "2021-26",
    role: "Lead Designer, UNCX Network",
    note: "Led brand, product design and motion in-house, from the rebrand to shipped interfaces and launch films.",
  },
  {
    years: "2018-21",
    role: "Designer, Switch Studios",
    note: "Worked inside the development team on design and production for 30 released HTML5 games.",
  },
  {
    years: "2016-18",
    role: "Designer & Animator, howecreative.co.uk",
    note: "Produced films, motion graphics and websites for international clients.",
  },
  {
    years: "2014-16",
    role: "2nd Line Support Technician, Qtac Solutions",
    note: "Senior support for HMRC payroll software; trained apprentices, rebuilt the company website.",
  },
  {
    years: "2012-16",
    role: "Web & Social Media Manager, Burger Theory",
    note: "Managed the website and social channels and supported events from the business's early pop-ups.",
  },
  {
    years: "2011-12",
    role: "Venue & Promotions Manager, Hot Biscuit",
    note: "Ran events, promotion and design across three Brighton music venues.",
  },
  {
    years: "2009-11",
    role: "Brand Manager, 412 Promotions",
    note: "Managed the brand and shop, designed for the web and edited contributions to the publication.",
  },
  {
    years: "2008-09",
    role: "Junior Helpdesk Technician, Right Click Computers",
    note: "Remote support for media servers in ~150 UK universities.",
  },
  {
    years: "2007-08",
    role: "Database Technician, BBC",
    note: "Core-database migration and cleansing at BBC Television Centre.",
  },
  {
    years: "2005-06",
    role: "Web Manager & Graphic Designer, Good Salon Guide",
    note: "Office network admin, graphic design, and building websites for clients.",
  },
] as const;

const RECENT_ROLE_COUNT = 3;

const QUALIFICATIONS = [
  {
    title: "BSc (Hons) Entertainment Technology, First Class",
    institution: "University of Portsmouth",
    year: "2007",
    detail:
      "The only First Class Honours on the course, and winner of the IBM Prize for Best Creative Technologies Project. My final dissertation received a grade of 90%, the highest in the department that year.",
  },
  {
    title: "Full Stack Coding Bootcamp",
    institution: "Tech Educators, 12 weeks intensive",
    year: "2024",
    detail:
      "A 12-week course in full-stack development with React, Next.js, Node.js, PostgreSQL and Supabase. I now use those skills to build and test working products alongside my design work.",
  },
] as const;

export function Method() {
  const headingReveal = useScrollReveal();
  const principleReveal = useScrollReveal(8, 0.65, 0.26);
  const [showAllRoles, setShowAllRoles] = useState(false);
  const visibleExperience = showAllRoles ? EXPERIENCE : EXPERIENCE.slice(0, RECENT_ROLE_COUNT);

  return (
    <section id="method" className="scroll-mt-24 border-t border-border">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <div className="mb-12 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <motion.h2 {...headingReveal} className="text-3xl md:text-4xl">How I work</motion.h2>
        </div>

        <div className="grid gap-10 md:grid-cols-3">
          {PRINCIPLES.map((principle, i) => (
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
            <motion.h2 {...headingReveal} className="text-3xl md:text-4xl">Experience</motion.h2>
            <span className="label-mono text-accent">
              2005 to today · {yearsSince(CAREER_START)} years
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

          {EXPERIENCE.length > RECENT_ROLE_COUNT && (
            <button
              type="button"
              onClick={() => setShowAllRoles((value) => !value)}
              aria-expanded={showAllRoles}
              className="mt-5 inline-flex min-h-11 items-center gap-2 border border-foreground/25 px-4 py-2.5 label-mono text-foreground transition-colors hover:border-foreground hover:text-accent"
            >
              {showAllRoles ? (
                <>
                  <Minus className="h-3 w-3" /> Show recent roles only
                </>
              ) : (
                <>
                  <Plus className="h-3 w-3" /> Show {EXPERIENCE.length - RECENT_ROLE_COUNT} earlier
                  roles
                </>
              )}
            </button>
          )}

        </div>

        <div id="education" className="mt-20 scroll-mt-24 border-t border-border pt-14">
          <div className="mb-8 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
            <h2 className="text-3xl md:text-4xl">Education &amp; recognition</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {QUALIFICATIONS.map((item) => (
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
