import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

import { home } from "../data/site-content.json";

const { showreel } = home;

/** The masthead reel: silent, looping, and playing on arrival unless the
 *  visitor prefers reduced motion. One control pauses and resumes it, and it
 *  rests while scrolled out of view. Two cuts are built for the page from the
 *  showreel project (src/site_cut.py there): a wide strip, and a 4:3 phone cut
 *  with fewer, larger tiles. Each has its own poster, set in home.css. */
export function Showreel() {
  const video = useRef<HTMLVideoElement>(null);
  const pausedByVisitor = useRef(false);
  const [playing, setPlaying] = useState(false);

  const play = async () => {
    try {
      await video.current?.play();
    } catch {
      // The browser declined to start it; the control stays on Play.
    }
  };

  useEffect(() => {
    const element = video.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof IntersectionObserver === "undefined") {
      void play();
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry) return;
      if (!entry.isIntersecting) element.pause();
      else if (!pausedByVisitor.current) void play();
    }, { threshold: 0.2 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    if (playing) {
      pausedByVisitor.current = true;
      video.current?.pause();
    } else {
      pausedByVisitor.current = false;
      void play();
    }
  };

  return (
    <figure className="reel">
      <video
        ref={video}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={showreel.label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src="/showreel-small.mp4" type="video/mp4" media="(max-width: 640px)" />
        <source src="/showreel.mp4" type="video/mp4" />
      </video>
      <button type="button" className="reel-toggle" onClick={toggle} aria-label={playing ? showreel.pause : showreel.play}>
        <span>
          {playing
            ? <Pause aria-hidden="true" className="size-3.5 fill-current" />
            : <Play aria-hidden="true" className="size-3.5 translate-x-px fill-current" />}
        </span>
      </button>
    </figure>
  );
}
