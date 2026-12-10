import { Link } from "react-router";

import { profile } from "../data/site-content.json";
// Use a distinct module URL so the CV copy travels with this lazy route.
import { cv } from "../data/site-content.json?cv";
import { usePageMeta } from "../lib/usePageMeta";

// Section labels read as editorial rules rather than headings: small mono
// caps, accent-coloured, with a hairline running to the right margin. Same
// device as the site, so the CV and the portfolio look like one system.
const SECTION_HEADING =
  "flex items-center gap-3 font-mono text-[11px] uppercase print:text-[10px] tracking-[0.2em] text-accent after:h-px after:flex-1 after:bg-accent/25";
const BULLET_LIST = "mt-1.5 space-y-1 print:space-y-0.5 text-[13px] leading-snug print:leading-normal text-foreground/80 cv-bullets";
const ENTRY_META = "whitespace-nowrap font-mono text-[11px] text-muted-foreground";

// Scoped, page-local style overrides.
//
// The global stylesheet (src/styles/theme.css) forces h1-h6 onto the site's
// display font via `!important` inside Tailwind's `base`
// cascade layer. A plain Tailwind class (even with the `!` important
// modifier, which only reaches the `utilities` layer) cannot win that fight:
// per the CSS cascade-layers spec, importance inverts layer priority, so an
// earlier layer's `!important` beats a later layer's `!important`. Re-opening
// the same `base` layer here - with a more specific `.cv-page h1` selector -
// lets this override win on specificity within that shared layer, without
// editing the global CSS files.
const CV_STYLES = `
  @layer base {
    .cv-page h1,
    .cv-page h2,
    .cv-page h3 {
      font-family: 'Fraunces', Georgia, 'Times New Roman', serif !important;
      letter-spacing: -0.01em !important;
      font-synthesis-weight: auto !important;
      text-transform: none !important;
    }
    .cv-page h1 { font-weight: 600 !important; }
    .cv-page h2 { font-weight: 500 !important; }
    .cv-page h3 { font-weight: 500 !important; }
  }

  .cv-page {
    font-family: 'Instrument Sans', ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    letter-spacing: normal;
  }

  /* No single word left alone on a paragraph's last line. */
  .cv-page main p,
  .cv-page main li {
    text-wrap-style: pretty;
  }

  .cv-page p,
  .cv-page main a,
  .cv-page li,
  .cv-page textarea {
    font-family: inherit;
    letter-spacing: normal;
  }

  /* Custom bullet: a small accent square, cheaper on space than a disc
     and consistent with the site's square-marker language. */
  .cv-bullets li {
    position: relative;
    padding-left: 0.85rem;
  }
  .cv-bullets li::before {
    content: "";
    position: absolute;
    left: 0;
    top: 0.52em;
    width: 0.28rem;
    height: 0.28rem;
    background: var(--accent);
  }

  .cv-page main a {
    color: var(--accent);
    text-decoration: underline;
    text-decoration-color: color-mix(in srgb, var(--accent) 35%, transparent);
    text-underline-offset: 2px;
  }

  .cv-page main a:hover,
  .cv-page main a:focus-visible {
    text-decoration-color: var(--accent);
  }

  /* Contact chips: quiet neutral boxes, not four red underlined links. */
  .cv-page .cv-contact a {
    color: var(--foreground);
    text-decoration: none;
  }
  .cv-page .cv-contact a:hover,
  .cv-page .cv-contact a:focus-visible {
    color: var(--accent);
    border-color: var(--accent);
    text-decoration: none;
  }

  .cv-page :focus-visible {
    outline-color: var(--accent);
  }

  @media print {
    /* The site's page colour would otherwise print below the CV. */
    html,
    body,
    #root {
      background: #fff !important;
    }
    .cv-page {
      background: #fff !important;
      color: var(--foreground) !important;
      min-height: 0 !important;
    }
    .cv-page .no-print {
      display: none !important;
    }
    /* Browsers give a printed A4 page different widths in CSS pixels: about
       718 in Chrome, 668 in Safari on a Mac, fewer on an iPhone. A narrower
       page wraps more lines and the CV runs to four pages. A fixed physical
       width (A4 less the 10mm margins) is exact in Chrome, and WebKit
       shrinks the wider sheet to fit, so the line breaks match everywhere. */
    .cv-page main {
      width: 190mm !important;
    }
    .cv-page * {
      box-shadow: none !important;
      text-shadow: none !important;
      print-color-adjust: exact;
      -webkit-print-color-adjust: exact;
    }
  }

  /* A4, so a saved PDF is the same from every Chromium browser. */
  @page {
    size: A4;
    margin: 10mm;
  }
`;

export function CV() {
  usePageMeta({
    title: cv.title,
    description: cv.description,
    path: "/cv",
    noIndex: true,
  });

  return (
    <div className="cv-page min-h-screen w-full bg-background pb-16 text-foreground print:pb-0">
      <style>{CV_STYLES}</style>

      {/* The controls sit in their own row above the sheet, on the site's
          paper, so they never cover the CV and never print. */}
      <nav
        aria-label={cv.actionsLabel}
        className="no-print mx-auto flex max-w-[828px] flex-wrap items-center justify-between gap-2 px-3 py-4 sm:px-6 max-[359px]:[&>*]:px-3 print:hidden"
      >
        <Link
          to="/"
          className="action-secondary whitespace-nowrap"
        >
          {cv.back}
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="action-primary whitespace-nowrap"
        >
          {cv.print}
        </button>
      </nav>

      <main className="mx-3 max-w-[780px] rounded-panel border border-border bg-white px-5 py-8 sm:mx-auto sm:px-12 sm:py-12 print:mx-0 print:max-w-none print:rounded-none print:border-0 print:p-0">
        {/* Masthead: name set large in the site's display serif, with a heavy
            accent rule beneath it. One strong graphic gesture, no ornament. */}
        <header className="page-intro mb-5 break-inside-avoid print:mb-7">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
            <div>
              <h1 className="text-[2.6rem] leading-[1.05] sm:text-5xl print:text-5xl">{profile.displayName}</h1>
              <p className="mt-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
                {profile.role}
              </p>
            </div>
            <p className="whitespace-nowrap font-mono text-[11px] uppercase print:text-[10px] leading-relaxed tracking-[0.14em] text-muted-foreground">
              {cv.location}
              <br />
              {cv.remote}
              <br />
              {cv.availability}
            </p>
          </div>

          <div className="mt-3 h-[3px] w-full bg-accent" />

          {/* Flex rather than a fixed grid: each box sizes to its own text and
              the boxes grow to share the row, so the email never wraps. */}
          {/* In print the boxes are one grid row with tighter padding: Safari
              sets the text a little wider than Chrome, and a wrapped row
              pushes a whole section onto another page. */}
          {/* A grid, so a box never drops onto a row by itself: one column on
              small phones, two up to the width where all four fit. */}
          <div className="cv-contact mt-4 grid grid-cols-1 gap-2 min-[420px]:grid-cols-2 min-[52rem]:grid-cols-[repeat(4,auto)] print:grid-cols-[repeat(4,auto)] print:gap-1">
            {cv.contacts.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noreferrer"
                className="block border border-border px-3 py-2 text-left transition-colors print:px-1.5"
              >
                <span className="block font-mono text-[11px] uppercase print:text-[10px] tracking-[0.18em] text-muted-foreground">
                  {item.label}
                </span>
                <span className="mt-0.5 block whitespace-nowrap text-[11.5px] leading-tight">{item.value}</span>
              </a>
            ))}
          </div>
        </header>

        {/* Page one in print has room to spare, so it is set with more air
            than page two: a larger summary, open leading and wider gaps. */}
        <h2 className={`${SECTION_HEADING} mb-3 print:mb-4`}>{cv.summaryHeading}</h2>
        <p className="mb-6 border-l-2 border-accent pl-4 text-[14px] leading-relaxed text-foreground print:mb-9 print:text-[15px]">
          {cv.summary}
        </p>

        {/* Page one in print: what I do now. The projects and skills are the
            evidence for the creative technologist title, so they lead. */}
        <section className="mb-6 print:mb-9">
          <h2 className={SECTION_HEADING}>{cv.projectsHeading}</h2>
          {cv.projects.map((project) => (
            <article key={project.title} className="mt-3 break-inside-avoid print:mt-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="text-[15px]">{project.title}</h3>
                <p className={ENTRY_META}>{project.dates}</p>
              </div>
              <p className="mt-1 text-[13px] leading-snug text-foreground/80 print:mt-1.5 print:leading-relaxed">{project.body}</p>
            </article>
          ))}
        </section>

        <section className="mb-6 break-inside-avoid">
          <h2 className={SECTION_HEADING}>{cv.skillsHeading}</h2>
          <div className="mt-3 space-y-1.5 text-[12.5px] leading-snug text-foreground/80 print:mt-5 print:space-y-3 print:text-[13px] print:leading-relaxed">
            {cv.skills.map((group) => (
              <p key={group.title}>
                <span className="font-semibold text-foreground">{group.title}:</span> {group.body}
              </p>
            ))}
          </div>
        </section>

        {/* Page two in print: where I have worked. Starting it here keeps the
            earlier-roles block, which cannot split, away from a page edge. */}
        <section className="mb-6 print:mb-4 print:break-before-page">
          <h2 className={SECTION_HEADING}>{cv.experienceHeading}</h2>

          {cv.experience.map((job) => (
            <article key={job.company} className="mt-5 break-inside-avoid print:mt-3">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="text-base">
                  {job.title} - {job.company}{" "}
                  <span className="font-normal text-muted-foreground">({job.sector})</span>
                </h3>
                <p className={ENTRY_META}>{job.dates}</p>
              </div>
              <p className="mt-1 text-sm italic text-muted-foreground">{job.context}</p>
              <ul className={BULLET_LIST}>
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}

          <article className="mt-5 break-inside-avoid print:mt-3">
            <h3 className="text-base">{cv.earlierExperienceHeading}</h3>
            <ul className="mt-1.5 grid gap-x-6 text-[12.5px] leading-snug text-foreground/80 sm:grid-cols-2 print:grid-cols-1">
              {cv.earlierExperience.map((item) => (
                <li
                  key={item.company}
                  className="flex items-baseline justify-between gap-3 border-b border-foreground/10 py-1 print:py-0.5"
                >
                  <span>
                    <span className="font-medium text-foreground">{item.company}</span> - {item.role}
                  </span>
                  <span className={ENTRY_META}>{item.dates}</span>
                </li>
              ))}
            </ul>
          </article>
        </section>

        <section className="mb-6 break-inside-avoid print:mb-4">
          <h2 className={SECTION_HEADING}>{cv.educationHeading}</h2>
          <ul className="mt-3 cv-bullets space-y-2 text-sm leading-snug text-foreground/80 print:mt-2 print:space-y-1 print:text-[13px]">
            <li>
              <span className="font-medium text-foreground">{cv.degree.title}</span>
              {" "}{cv.degree.detail}
              <span className="mt-1 block text-muted-foreground">
                {cv.degree.recognition}
              </span>
            </li>
            <li>
              <span className="font-medium text-foreground">{cv.bootcamp.title}</span>{" "}{cv.bootcamp.detail}
            </li>
          </ul>
        </section>

        <section className="break-inside-avoid">
          <h2 className={SECTION_HEADING}>{cv.languagesHeading}</h2>
          <p className="mt-3 text-sm text-foreground/80 print:mt-2 print:text-[13px]">{cv.languages}</p>
        </section>
      </main>
    </div>
  );
}
