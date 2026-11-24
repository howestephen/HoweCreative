import { lazy, Suspense, useRef } from "react";

import { home } from "../data/site-content.json";

// The composition and its player load as their own chunk, after the headline.
const MastheadStage = lazy(() => import("./masthead/MastheadStage"));

/** The headline, one line of who and what, and the work arriving on the page
 *  around them. Contact and the CV are in the header; the portrait is with Contact. */
export function Masthead() {
  const { headline, summary } = home.hero;
  const copy = useRef<HTMLDivElement>(null);
  return (
    <section id="top" aria-labelledby="masthead-title" className="page-frame masthead">
      <div className="masthead-copy" ref={copy}>
        <h1 id="masthead-title">
          <span className="masthead-line"><span className="home-line" data-masthead-cue>{headline.firstLine}</span></span>{" "}
          <span className="masthead-line"><span className="home-line" data-masthead-cue>{headline.secondLine}</span></span>{" "}
          <span className="masthead-line text-accent">
            <span className="home-line" data-masthead-cue><em>{headline.accent}</em>{headline.punctuation}</span>
          </span>
        </h1>
        <p className="masthead-summary" data-masthead-cue>{summary}</p>
      </div>
      <div className="masthead-reel">
        <Suspense fallback={<div className="stage stage-waiting" />}>
          <MastheadStage copy={copy} />
        </Suspense>
      </div>
    </section>
  );
}
