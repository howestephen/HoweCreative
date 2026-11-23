import { home } from "../data/site-content.json";
import { scrollToSection } from "../lib/navigation-scroll";
import { PlotterMark } from "./PlotterMark";

const { hero } = home;

export function Masthead() {
  return (
    <section id="top" className="mx-auto max-w-6xl scroll-mt-24 px-6 pb-9 pt-24 md:py-24 md:pt-32">
      <div className="masthead-intro">
        <div className="masthead-availability">
          <span className="inline-flex items-center gap-2 label-mono text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {hero.availability}
          </span>
        </div>

        <h1 className="text-[clamp(2.6rem,6.4vw,5rem)] leading-[1.04] max-[359px]:text-[2.25rem]">
          <span className="masthead-line"><span className="home-line">{hero.headline.firstLine}</span></span>{" "}
          <span className="masthead-line"><span className="home-line">{hero.headline.secondLine}</span></span>{" "}
          <span className="masthead-line text-accent">
            <span className="home-line"><em className="italic">{hero.headline.accent}</em>{hero.headline.punctuation}</span>
          </span>
        </h1>

        <p className="masthead-summary max-w-xl text-lg leading-relaxed text-muted-foreground">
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
            className="action-primary"
          >
            {home.work.heading}
          </a>
          <a
            href="/cv"
            className="action-secondary"
          >
            {hero.cvButton}
          </a>
        </div>
        <div className="masthead-mark">
          <PlotterMark />
        </div>
      </div>
    </section>
  );
}
