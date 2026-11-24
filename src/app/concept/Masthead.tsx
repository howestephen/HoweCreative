import { home } from "../data/site-content.json";
import { Showreel } from "./Showreel";

/** Three things only: the headline, one line of who and what, and the reel.
 *  Contact and the CV are in the header; the portrait is with Contact. */
export function Masthead() {
  const { headline, summary } = home.hero;
  return (
    <section id="top" aria-labelledby="masthead-title" className="page-frame masthead">
      <h1 id="masthead-title">
        <span className="masthead-line"><span className="home-line">{headline.firstLine}</span></span>{" "}
        <span className="masthead-line"><span className="home-line">{headline.secondLine}</span></span>{" "}
        <span className="masthead-line text-accent">
          <span className="home-line"><em>{headline.accent}</em>{headline.punctuation}</span>
        </span>
      </h1>
      <p className="masthead-summary masthead-follow">{summary}</p>
      <div className="masthead-reel"><Showreel /></div>
    </section>
  );
}
