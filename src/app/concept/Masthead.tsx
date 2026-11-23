import { ArrowDown, ArrowRight } from "lucide-react";
import { home, profile } from "../data/site-content.json";
import { jumpToSection } from "../lib/navigation-scroll";
import { FeaturedFilm } from "./FeaturedFilm";
import { PlotterMark } from "./PlotterMark";

export function Masthead() {
  const { headline } = home.hero;
  return (
    <section id="top" aria-labelledby="masthead-title" className="page-frame masthead-intro">
      <p className="masthead-role label-mono">{profile.role}</p>
      <h1 id="masthead-title">
        <span className="masthead-line"><span className="home-line">{headline.firstLine}</span></span>{" "}
        <span className="masthead-line"><span className="home-line">{headline.secondLine}{" "}
          <span className="masthead-accent text-accent"><em>{headline.accent}</em>{headline.punctuation}</span>
        </span></span>
      </h1>
      <div className="masthead-actions">
        <p className="masthead-availability text-sm text-muted-foreground">
          <span aria-hidden className="inline-block size-1.5 rounded-full bg-accent" />{" "}
          {home.hero.availability}
          <span className="masthead-location">{home.hero.location}</span>
        </p>
        <a href="#work" onClick={(event) => jumpToSection(event, "work")} className="action-link">{home.work.heading}<ArrowDown size={16} aria-hidden /></a>
      </div>
      <FeaturedFilm />
      <div className="masthead-mark"><PlotterMark /></div>
    </section>
  );
}

export function ProfileIntroduction() {
  const { introduction } = home;
  return (
    <section className="page-frame" aria-labelledby="profile-heading">
      <div className="profile-introduction">
        <img className="profile-print" src="/profile-photo.webp" width={800} height={947} alt="" />
        <h2 id="profile-heading" data-home-entry className="profile-name text-[clamp(1.6rem,3vw,2.4rem)] leading-tight">
          <span className="home-line">{introduction.heading}</span>
        </h2>
        <p className="profile-bio max-w-[56ch] leading-relaxed text-muted-foreground">{introduction.body}</p>
        <a href="/cv" className="profile-cv action-link">{introduction.cvButton}<ArrowRight aria-hidden size={15} /></a>
      </div>
    </section>
  );
}
