import { ArrowDown, Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";

import { home } from "../data/site-content.json";
import { jumpToSection } from "../lib/navigation-scroll";

const PORTRAIT = "(max-width: 700px), (max-aspect-ratio: 1/1)";
const MOTION = "(prefers-reduced-motion: reduce)";
const reelFile = (portrait: boolean, extension: "mp4" | "jpg") =>
  `/masthead/reel-hero-${portrait ? "phone" : "wide"}.${extension}?v=3`;

export function Masthead() {
  const { headline, summary } = home.hero;
  const { play, pause, replay, label } = home.showreel;
  const hero = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  // Explicit playback overrides the system preference. An explicit pause
  // survives scrolling out of view and returning to the reel.
  const preference = useRef<"automatic" | "play" | "pause">("automatic");
  const restart = useRef(false);
  const [status, setStatus] = useState<"poster" | "playing" | "paused" | "ended">("poster");

  function startVideo(element: HTMLVideoElement) {
    const source = reelFile(window.matchMedia(PORTRAIT).matches, "mp4");
    if (element.getAttribute("src") !== source) {
      const time = element.currentTime;
      element.src = source;
      element.currentTime = time;
    }
    if (restart.current) {
      element.currentTime = 0;
      restart.current = false;
    }
    // Muted autoplay can still be refused by a browser or low-power mode.
    // The poster and manual play control then remain available.
    element.muted = true;
    void element.play().catch(() => {});
  }

  useEffect(() => {
    const section = hero.current;
    const element = video.current;
    if (!section || !element) return;
    const motion = window.matchMedia(MOTION);
    const portrait = window.matchMedia(PORTRAIT);
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    let visible = false;

    const syncPlayback = () => {
      const allowed = preference.current === "play" ||
        (preference.current === "automatic" && !motion.matches && !connection?.saveData);
      if (!visible || document.hidden || !allowed) element.pause();
      else if (!restart.current) startVideo(element);
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
      syncPlayback();
    }, { threshold: 0.18 });
    const onMotionChange = () => {
      if (motion.matches) {
        preference.current = "automatic";
        element.pause();
        setStatus("poster");
      }
      syncPlayback();
    };
    const onPortraitChange = () => {
      if (!element.paused) startVideo(element);
    };

    observer.observe(section);
    motion.addEventListener("change", onMotionChange);
    portrait.addEventListener("change", onPortraitChange);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", onMotionChange);
      portrait.removeEventListener("change", onPortraitChange);
      document.removeEventListener("visibilitychange", syncPlayback);
    };
  }, []);

  const toggle = () => {
    if (!video.current) return;
    if (video.current.paused) {
      preference.current = "play";
      if (restart.current) setStatus("poster");
      startVideo(video.current);
    } else {
      preference.current = "pause";
      video.current.pause();
    }
  };

  const Icon = status === "playing" ? Pause : status === "ended" ? RotateCcw : Play;
  const action = status === "playing" ? pause : status === "ended" ? replay : play;

  return (
    <section id="top" ref={hero} aria-labelledby="masthead-title" className="masthead">
      <div className="masthead-film">
        <picture aria-hidden="true">
          <source media={PORTRAIT} srcSet={reelFile(true, "jpg")} />
          <img src={reelFile(false, "jpg")} alt="" fetchPriority="high" />
        </picture>
        <video ref={video} aria-label={label} muted playsInline preload="none"
          data-visible={status !== "poster"}
          onPlaying={() => setStatus("playing")}
          onPause={() => setStatus((previous) => previous === "playing" ? "paused" : previous)}
          onEnded={() => { restart.current = true; setStatus("ended"); }}
          onError={() => setStatus("poster")}
          onTimeUpdate={(event) => {
            const { currentTime, duration } = event.currentTarget;
            if (Number.isFinite(duration) && duration > 0) {
              hero.current?.style.setProperty("--reel-progress", String(currentTime / duration));
            }
          }}
        />
      </div>
      <div className="page-frame masthead-inner">
        <div className="masthead-copy">
          <h1 id="masthead-title">
            <span className="masthead-line">{headline.firstLine}</span>{" "}
            <span className="masthead-line">{headline.secondLine}</span>{" "}
            <span className="masthead-line text-accent"><em>{headline.accent}</em>{headline.punctuation}</span>
          </h1>
          <p className="masthead-summary">{summary}</p>
        </div>
        <div className="masthead-rail">
          <Link to="/#work" onClick={(event) => jumpToSection(event, "work")} className="masthead-work">
            {home.work.heading} <ArrowDown className="size-4 text-accent" aria-hidden="true" />
          </Link>
          <button type="button" className="reel-toggle" onClick={toggle}>
            <Icon className="size-4 text-accent" aria-hidden="true" /> {action}
          </button>
        </div>
      </div>
    </section>
  );
}
