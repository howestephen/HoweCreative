import { useEffect, useMemo, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { Player, type PlayerRef } from "@remotion/player";

import { home } from "../../data/site-content.json";
import { FPS, SLOTS, TOTAL_FRAMES, layoutFor, type Variant } from "./layout";
import { MastheadComposition } from "./MastheadComposition";

const { showreel } = home;
const WIDE = "(min-width: 48rem)";
const REDUCED = "(prefers-reduced-motion: reduce)";
/** A frame with every print settled, for visitors who prefer no motion. */
const RESTING_FRAME = 100;

function useVariant(): Variant {
  const [variant, setVariant] = useState<Variant>(() => (window.matchMedia(WIDE).matches ? "wide" : "tall"));
  useEffect(() => {
    const query = window.matchMedia(WIDE);
    const update = () => setVariant(query.matches ? "wide" : "tall");
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return variant;
}

/** The live masthead: a Remotion composition played in the page. It rests
 *  while off screen, has one pause control and holds still under reduced motion. */
export default function MastheadStage() {
  const variant = useVariant();
  const { width, height } = layoutFor(variant);
  const player = useRef<PlayerRef>(null);
  const stage = useRef<HTMLDivElement>(null);
  const pausedByVisitor = useRef(false);
  const [playing, setPlaying] = useState(false);
  const still = useMemo(() => window.matchMedia(REDUCED).matches, []);
  const inputProps = useMemo(() => ({ variant }), [variant]);

  useEffect(() => {
    const current = player.current;
    if (!current) return;
    const onPlay = () => setPlaying(true), onPause = () => setPlaying(false);
    current.addEventListener("play", onPlay);
    current.addEventListener("pause", onPause);
    setPlaying(current.isPlaying());
    return () => {
      current.removeEventListener("play", onPlay);
      current.removeEventListener("pause", onPause);
    };
  }, [variant]);

  useEffect(() => {
    const element = stage.current;
    if (!element || still) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry) return;
      if (!entry.isIntersecting) player.current?.pause();
      else if (!pausedByVisitor.current) player.current?.play();
    }, { threshold: 0.15 });
    observer.observe(element);
    return () => observer.disconnect();
  }, [still, variant]);

  const toggle = () => {
    pausedByVisitor.current = playing;
    if (playing) player.current?.pause();
    else player.current?.play();
  };

  const works = Object.values(SLOTS).flatMap((slot) => slot.prints.map((print) => print.label));

  return (
    <div ref={stage} className="stage" style={{ aspectRatio: `${width} / ${height}` }}>
      <div role="img" aria-label={`${showreel.label}: ${[...new Set(works)].join(", ")}`}>
        <Player
          key={variant}
          ref={player}
          component={MastheadComposition}
          inputProps={inputProps}
          durationInFrames={TOTAL_FRAMES}
          fps={FPS}
          compositionWidth={Math.round(width)}
          compositionHeight={Math.round(height)}
          initialFrame={still ? RESTING_FRAME : 0}
          autoPlay={!still}
          loop
          initiallyMuted
          acknowledgeRemotionLicense
          style={{ width: "100%" }}
        />
      </div>
      <button type="button" className="reel-toggle" onClick={toggle} aria-label={playing ? showreel.pause : showreel.play}>
        <span>
          {playing
            ? <Pause aria-hidden="true" className="size-3.5 fill-current" />
            : <Play aria-hidden="true" className="size-3.5 translate-x-px fill-current" />}
        </span>
      </button>
    </div>
  );
}
