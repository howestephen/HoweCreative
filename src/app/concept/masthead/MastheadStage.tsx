import { useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { Pause, Play } from "lucide-react";
import { Player, type PlayerRef } from "@remotion/player";

import { home } from "../../data/site-content.json";
import { FPS, PHONE_RESTING_FRAME, RESTING_FRAME, TOTAL_FRAMES, copyPose, layoutFor } from "./layout";
import { MastheadComposition } from "./MastheadComposition";

const { showreel } = home;

const useMediaQuery = (query: string) => {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    media.addEventListener("change", update);
    update();
    return () => media.removeEventListener("change", update);
  }, [query]);
  return matches;
};

export default function MastheadStage({ copy }: { copy: RefObject<HTMLDivElement | null> }) {
  const variant = useMediaQuery("(min-width: 48rem)") ? "wide" : "tall";
  const still = useMediaQuery("(prefers-reduced-motion: reduce)");
  const { width, height } = layoutFor(variant);
  const player = useRef<PlayerRef>(null);
  const stage = useRef<HTMLDivElement>(null);
  const savedFrame = useRef(0);
  const started = useRef(false);
  const ended = useRef(false);
  const pausedByVisitor = useRef(false);
  const [playing, setPlaying] = useState(false);
  const inputProps = useMemo(() => ({ variant, still }), [variant, still]);

  useEffect(() => {
    const current = player.current;
    const lines = copy.current?.querySelectorAll<HTMLElement>("[data-masthead-cue]");
    if (!current || !lines) return;

    const applyFrame = ({ detail }: { detail: { frame: number } }) => {
      if (still) return;
      savedFrame.current = detail.frame;
      lines.forEach((element, index) => {
        const { x, y, rotate, opacity } = copyPose(detail.frame, index, variant);
        element.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${rotate}deg)`;
        element.style.opacity = String(opacity);
      });
    };
    const onPlay = () => { started.current = true; setPlaying(true); };
    const onPause = () => setPlaying(false);
    const onEnd = () => { ended.current = true; setPlaying(false); };
    current.addEventListener("play", onPlay);
    current.addEventListener("pause", onPause);
    current.addEventListener("ended", onEnd);
    current.addEventListener("frameupdate", applyFrame);
    current.addEventListener("seeked", applyFrame);
    if (!still && savedFrame.current > 0) {
      current.seekTo(savedFrame.current);
      applyFrame({ detail: { frame: savedFrame.current } });
    }
    setPlaying(!still && current.isPlaying());
    return () => {
      current.removeEventListener("play", onPlay);
      current.removeEventListener("pause", onPause);
      current.removeEventListener("ended", onEnd);
      current.removeEventListener("frameupdate", applyFrame);
      current.removeEventListener("seeked", applyFrame);
      lines.forEach((element) => {
        element.style.removeProperty("transform");
        element.style.removeProperty("opacity");
      });
    };
  }, [copy, still, variant]);

  useEffect(() => {
    const element = stage.current;
    const current = player.current;
    if (!element || !current || still) return;
    // The window can be lower than the first screen on a small phone.
    // Only run the shared clock while the masthead is within view.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting && !pausedByVisitor.current && !ended.current) current.play();
      else if (!entry?.isIntersecting) current.pause();
    }, { threshold: 0.15 });
    observer.observe(element);
    return () => observer.disconnect();
  }, [still, variant]);

  const toggle = () => {
    const current = player.current;
    if (!current) return;
    pausedByVisitor.current = playing;
    if (playing) {
      current.pause();
      return;
    }
    if (ended.current || !started.current) current.seekTo(0);
    ended.current = false;
    current.play();
  };

  return (
    <div ref={stage} className="stage" style={{ aspectRatio: `${width} / ${height}` }}>
      <div role="img" aria-label={`${showreel.label}: UNCX Network launch films and Quiver launch film`}>
        <Player
          key={`${variant}:${still}`}
          ref={player}
          component={MastheadComposition}
          inputProps={inputProps}
          durationInFrames={TOTAL_FRAMES}
          fps={FPS}
          compositionWidth={width}
          compositionHeight={height}
          initialFrame={still ? (variant === "wide" ? RESTING_FRAME : PHONE_RESTING_FRAME) : 0}
          initiallyMuted
          clickToPlay={false}
          doubleClickToFullscreen={false}
          acknowledgeRemotionLicense
          style={{ width: "100%" }}
        />
      </div>
      {!still && <button type="button" className="reel-toggle" onClick={toggle} aria-label={playing ? showreel.pause : showreel.play}>
        <span>
          {playing
            ? <Pause aria-hidden="true" className="size-3.5 fill-current" />
            : <Play aria-hidden="true" className="size-3.5 translate-x-px fill-current" />}
        </span>
      </button>}
    </div>
  );
}
