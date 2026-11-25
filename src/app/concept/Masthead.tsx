import { Pause, Play, SkipBack } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router";
import { portfolioProjects } from "../data/portfolio";

import { home } from "../data/site-content.json";

const PORTRAIT = "(max-aspect-ratio: 1/1)";
const MOTION = "(prefers-reduced-motion: reduce)";
const POSTER_HOLD_MS = 8000;
const reelFile = (portrait: boolean, extension: "mp4" | "jpg") =>
  `/masthead/reel-hero-${portrait ? "phone" : "wide"}.${extension}?v=17-steady-pan`;

function cueForTime(seconds: number): number {
  const next = home.showreel.cues.findIndex((cue) => cue.at > seconds);
  return next < 0 ? home.showreel.cues.length - 1 : Math.max(0, next - 1);
}

export function Masthead() {
  const { headline, summary } = home.hero;
  const { controls, play, pause, rewind, label } = home.showreel;
  const hero = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  // Explicit playback overrides the system preference. An explicit pause
  // survives scrolling out of view and returning to the reel.
  const preference = useRef<"automatic" | "play" | "pause">("automatic");
  const restart = useRef(false);
  const holdTimer = useRef<number | undefined>(undefined);
  const restoreTime = useRef<number | null>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const [changingSource, setChangingSource] = useState(false);
  const [params] = useSearchParams();
  const studyOpen = portfolioProjects.some((project) => project.slug === params.get("study"));
  const [status, setStatus] = useState<"poster" | "playing" | "paused" | "holding" | "ended">("poster");

  const lastCue = useRef(0);
  const [cueIndex, setCueIndex] = useState(0);
  const cue = home.showreel.cues[status === "poster" ? 0 : cueIndex];

  function position(seconds: number, duration: number) {
    const next = cueForTime(seconds);
    if (next !== lastCue.current) {
      lastCue.current = next;
      setCueIndex(next);
    }
    if (progress.current && Number.isFinite(duration) && duration > 0) {
      progress.current.style.transform = `scaleX(${Math.min(1, seconds / duration)})`;
    }
  }

  function selectSource(element: HTMLVideoElement) {
    const source = reelFile(window.matchMedia(PORTRAIT).matches, "mp4");
    if (element.getAttribute("src") === source) return;
    restoreTime.current ??= element.currentTime;
    setChangingSource(true);
    element.preload = "auto";
    element.src = source;
  }

  function cancelHold() {
    window.clearTimeout(holdTimer.current);
    holdTimer.current = undefined;
  }

  function startVideo(element: HTMLVideoElement) {
    cancelHold();
    selectSource(element);
    if (restart.current) {
      if (restoreTime.current !== null) restoreTime.current = 0;
      element.currentTime = 0;
      restart.current = false;
    }
    // Muted autoplay can still be refused by a browser or low-power mode.
    // The poster and manual play control then remain available.
    element.muted = true;
    void element.play().catch(() => {
      if (element.paused) setStatus((previous) => previous === "poster" ? "poster" : "paused");
    });
  }

  useEffect(() => {
    const section = hero.current;
    const element = video.current;
    if (!section || !element) return;
    const motion = window.matchMedia(MOTION);
    const portrait = window.matchMedia(PORTRAIT);
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    let visible = false;
    if (studyOpen) element.pause();

    const syncPlayback = () => {
      const allowed = preference.current === "play" ||
        (preference.current === "automatic" && !motion.matches && !connection?.saveData);
      if (!visible || document.hidden || studyOpen) {
        cancelHold();
        element.pause();
        return;
      }
      if (element.hasAttribute("src") && (allowed || preference.current === "pause")) selectSource(element);
      if (restart.current) {
        if (!allowed || motion.matches || connection?.saveData) {
          cancelHold();
          setStatus("ended");
        } else if (holdTimer.current === undefined) {
          setStatus("holding");
          holdTimer.current = window.setTimeout(() => {
            holdTimer.current = undefined;
            if (visible && !document.hidden && !studyOpen && !motion.matches &&
                !connection?.saveData && preference.current !== "pause") startVideo(element);
          }, POSTER_HOLD_MS);
        }
      } else if (allowed) startVideo(element);
      else element.pause();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = (entry?.isIntersecting ?? false) && (entry?.intersectionRatio ?? 0) >= .18;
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

    let frameId: number | undefined;
    const onFrame: VideoFrameRequestCallback = (_, frame) => {
      position(frame.mediaTime, element.duration);
      frameId = element.requestVideoFrameCallback(onFrame);
    };
    if (typeof element.requestVideoFrameCallback === "function") frameId = element.requestVideoFrameCallback(onFrame);

    const onEnded = () => {
      restart.current = true;
      setStatus("ended");
      syncPlayback();
    };
    element.addEventListener("ended", onEnded);
    observer.observe(section);
    motion.addEventListener("change", onMotionChange);
    portrait.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      if (frameId !== undefined) element.cancelVideoFrameCallback(frameId);
      cancelHold();
      element.removeEventListener("ended", onEnded);
      observer.disconnect();
      motion.removeEventListener("change", onMotionChange);
      portrait.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
    };
  }, [studyOpen]);

  const toggle = () => {
    if (!video.current) return;
    if (status === "holding") {
      cancelHold();
      preference.current = "pause";
      setStatus("ended");
      return;
    }
    if (video.current.paused) {
      preference.current = "play";
      if (restart.current) setStatus("poster");
      startVideo(video.current);
    } else {
      preference.current = "pause";
      video.current.pause();
    }
  };

  const running = status === "playing" || status === "holding";
  const Icon = running ? Pause : Play;

  const startFromBeginning = () => {
    const element = video.current;
    if (!element) return;
    preference.current = "play";
    restart.current = true;
    position(0, element.duration);
    startVideo(element);
  };

  return (
    <section id="top" ref={hero} data-nav-surface="reel" aria-labelledby="masthead-title" className="masthead">
      <div className="masthead-film" data-project={cue?.project}>
        <picture aria-hidden="true">
          <source media={PORTRAIT} srcSet={reelFile(true, "jpg")} />
          <img src={reelFile(false, "jpg")} alt="" fetchPriority="high" />
        </picture>
        <video ref={video} aria-label={label} muted playsInline preload="none"
          data-visible={!changingSource && status !== "poster"}
          onLoadedMetadata={(event) => {
            const element = event.currentTarget;
            const time = restoreTime.current ?? 0;
            restoreTime.current = null;
            if (time > 0 && Number.isFinite(element.duration)) {
              // The final sample remains seekable in a paused replacement source.
              element.currentTime = Math.min(time, Math.max(0, element.duration - .018));
            } else {
              setChangingSource(false);
            }
          }}
          onSeeked={(event) => {
            setChangingSource(false);
            position(event.currentTarget.currentTime, event.currentTarget.duration);
          }}
          onPlaying={() => setStatus("playing")}
          onPause={() => setStatus((previous) => previous === "playing" ? "paused" : previous)}
          onError={() => setStatus("poster")}
          onTimeUpdate={(event) => {
            const { currentTime, duration } = event.currentTarget;
            if (typeof event.currentTarget.requestVideoFrameCallback !== "function") position(currentTime, duration);
          }}
        />
      </div>
      <div className="page-frame masthead-inner">
        <div className="masthead-copy">
          <div className="masthead-words">
            <h1 id="masthead-title">
              <span className="masthead-line">{headline.opening} <span className="text-accent">{headline.firstAccent}</span></span>{" "}
              <span className="masthead-line">{headline.secondLine}</span>{" "}
              <span className="masthead-line"><em><span className="text-accent">{headline.secondAccent}</span> {headline.closing}</em>{headline.punctuation}</span>
            </h1>
            <p className="masthead-summary">{summary}</p>
          </div>
        </div>
        <div className="masthead-rail">
          {cue && (
            <p key={cue.at} className="masthead-credit">
              <strong>{cue.project}</strong><span>{cue.detail}</span>
            </p>
          )}
          <div className="reel-controls" role="group" aria-label={controls}>
            <span aria-hidden="true">{controls}</span>
            <button type="button" className="reel-control" onClick={startFromBeginning} aria-label={rewind} title={rewind}>
              <SkipBack className="size-4" aria-hidden="true" />
            </button>
            <button type="button" className="reel-control" onClick={toggle} aria-label={running ? pause : play} title={running ? pause : play}>
              <Icon className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
      <span ref={progress} className="masthead-progress" aria-hidden="true" />
    </section>
  );
}
