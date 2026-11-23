import { motion } from "motion/react";
import { useScrollReveal } from "../lib/scroll-reveal";

const PRACTICES = [
  {
    title: "Brand & product design",
    points: [
      "Designed the 2022 UNCX rebrand and directed the studio on the 2024 update",
      "Built reusable Figma components for navigation across UNCX products",
      "Developed wireframes and UI for 10+ UNCX app concepts, including 3-4 that shipped",
      "Made interactive prototypes so teams could assess ideas before development",
    ],
    tools: "Figma · Prototyping · UI/UX",
  },
  {
    title: "3D, motion & art direction",
    points: [
      "Took four Quiver launch films from script and art direction to final edit",
      "Produced 200+ UNCX videos across launches, explainers and education",
      "Built reusable 3D scenes, camera rigs and material libraries for repeat production",
      "Use generative imagery, compositing and sound where they serve the film",
    ],
    tools: "Cinema 4D · Redshift · After Effects",
  },
  {
    title: "Prototypes & creative tools",
    points: [
      "Design and build working front-end prototypes to make ideas testable",
      "Building two personal apps: Badger Club for badge tracking and Noticia Lingo for language learning",
      "Built a publishing workflow for Solana Diary with my approval before each post went live",
      "Use AI-assisted development and testing to build reusable production tools",
    ],
    tools: "Claude Code · Codex · Node.js",
  },
] as const;

export function Capabilities() {
  const headingReveal = useScrollReveal();
  const cardReveal = useScrollReveal(8, 0.65, 0.26);

  return (
    <section id="capabilities" className="scroll-mt-24 border-t border-border bg-card/60">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <motion.h2 {...headingReveal} className="text-3xl md:text-4xl">What I do</motion.h2>
        </div>
        <motion.p {...headingReveal} className="mb-12 max-w-xl text-sm leading-relaxed text-muted-foreground">
          I can take responsibility for a whole brief or join a team for a specific stage,
          from early concepts and prototypes to production and handover.
        </motion.p>

        <div className="grid gap-px border border-border bg-border lg:grid-cols-3">
          {PRACTICES.map((practice, i) => (
            <motion.div
              key={practice.title}
              {...cardReveal}
              transition={{ ...cardReveal.transition, delay: i === 0 ? 0 : i === 1 ? 0.05 : 0.08 }}
              className="flex flex-col bg-background p-7"
            >
              {/* Red accent bar replaces the index number; it also gives every
                  card an identical top element so the titles line up. */}
              <span className="mb-5 block h-1 w-8 shrink-0 bg-accent" aria-hidden />
              {/* When the cards sit side by side, reserve two lines so bullet
                  lists start at the same level however the title wraps. */}
              <h3 className="mb-5 flex items-start lg:min-h-[2.75em] text-2xl leading-snug">
                {practice.title}
              </h3>
              <ul className="mb-6 space-y-2.5">
                {practice.points.map((point) => (
                  <li key={point} className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground">
                    <span className="mt-[0.55em] h-1 w-1 shrink-0 bg-accent" aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>
              {/* mt-auto keeps the tools row bottom-aligned across cards; the
                  ul's mb-6 guarantees the divider never crowds the last bullet
                  even in the tallest card, where mt-auto collapses to zero. */}
              <div className="mt-auto border-t border-border pt-4 meta-mono text-muted-foreground">
                {practice.tools}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
