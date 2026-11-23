import { home, profile } from "../data/site-content.json";
import { jumpToSection } from "../lib/navigation-scroll";
import { PlotterMark } from "./PlotterMark";

export function Masthead() {
  const { hero } = home;
  const { headline } = hero;
  return (
    <section id="top" aria-labelledby="masthead-title" className="page-frame masthead">
      <div className="masthead-copy">
        <p className="masthead-role label-mono">{profile.role}</p>
        <h1 id="masthead-title">
          <span className="masthead-line"><span className="home-line">{headline.firstLine}</span></span>{" "}
          <span className="masthead-line"><span className="home-line">{headline.secondLine}</span></span>{" "}
          <span className="masthead-line text-accent">
            <span className="home-line"><em>{headline.accent}</em>{headline.punctuation}</span>
          </span>
        </h1>
        <div className="masthead-about masthead-follow">
          <img className="masthead-portrait" src="/profile-photo.webp" width={800} height={947} alt={hero.portraitAlt} />
          <p className="leading-relaxed text-muted-foreground">{hero.introduction}</p>
        </div>
        <div className="masthead-actions masthead-follow">
          <a href="#contact" onClick={(event) => jumpToSection(event, "contact")} className="action-primary">
            {hero.contactButton}
          </a>
          <a href="/cv" className="action-secondary">{hero.cvButton}</a>
        </div>
        <p className="masthead-availability masthead-follow text-sm text-muted-foreground">
          <span aria-hidden className="inline-block size-1.5 rounded-full bg-accent" />{" "}
          {hero.availability} <span className="masthead-location">{hero.location}</span>
        </p>
      </div>
      <div className="masthead-mark"><PlotterMark /></div>
    </section>
  );
}
