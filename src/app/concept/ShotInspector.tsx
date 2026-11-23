import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Pause, Play, RotateCcw } from "lucide-react";
import type { home } from "../data/site-content.json";
import { posterUrl } from "../lib/responsive-image";

type Shot = NonNullable<(typeof home.capabilities.examples)[number]["shot"]>;

export function ShotInspector({ shot, project }: { shot: Shot; project: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const pendingSeek = useRef<number | null>(null);
  const [frame, setFrame] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const lastFrame = shot.frames - 1;

  const loadClip = (video: HTMLVideoElement) => {
    if (video.hasAttribute("src") && !video.error) return;
    setFailed(false);
    video.preload = "auto";
    video.src = shot.src;
    video.load();
  };

  const applySeek = (video: HTMLVideoElement) => {
    if (pendingSeek.current === null || video.readyState < 1) return;
    // Seek inside the frame rather than at a boundary shared by adjacent frames.
    video.currentTime = pendingSeek.current === 0 ? 0 : (pendingSeek.current + 0.25) / shot.fps;
    pendingSeek.current = null;
  };

  const scrub = (target: number) => {
    const video = videoRef.current;
    if (!video) return;
    if (!video.paused) video.pause();
    pendingSeek.current = target;
    setFrame(target);
    loadClip(video);
    applySeek(video);
  };

  const togglePlayback = async () => {
    const video = videoRef.current;
    if (!video) return;
    if (!video.paused) {
      video.pause();
      return;
    }
    loadClip(video);
    if (video.ended || frame === lastFrame) {
      pendingSeek.current = 0;
      setFrame(0);
    }
    applySeek(video);
    try {
      await video.play();
      setFailed(false);
    } catch (error) {
      // Pausing or seeking while a play request buffers is an intentional interruption.
      if (error instanceof DOMException && error.name === "AbortError") return;
      setPlaying(false);
      setFailed(true);
    }
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const stop = () => { if (!video.paused) video.pause(); };
    const observer = typeof IntersectionObserver === "undefined" ? null :
      new IntersectionObserver(([entry]) => { if (entry && !entry.isIntersecting) stop(); });
    observer?.observe(video);
    const onVisibility = () => { if (document.hidden) stop(); };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      stop();
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!playing || !video) return;
    let tick = 0;
    const readFrame = () => {
      if (video.paused || video.ended) return;
      setFrame(Math.min(lastFrame, Math.floor(video.currentTime * shot.fps)));
      tick = window.requestAnimationFrame(readFrame);
    };
    tick = window.requestAnimationFrame(readFrame);
    return () => window.cancelAnimationFrame(tick);
  }, [playing, lastFrame, shot.fps]);

  const frameText = shot.frameLabel.replace("{current}", String(frame + 1)).replace("{total}", String(shot.frames));
  const playLabel = playing ? shot.pause : frame === lastFrame ? shot.replay : shot.play;
  const Icon = playing ? Pause : frame === lastFrame ? RotateCcw : Play;

  return (
    <figure className="shot-inspector practice-evidence min-w-0">
      <video
        ref={videoRef} aria-label={shot.label} poster={posterUrl(shot.startFrame, 960)}
        width={1920} height={1080} playsInline muted preload="none"
        className="block aspect-video w-full rounded-control bg-black"
        onLoadedMetadata={(event) => applySeek(event.currentTarget)}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onEnded={() => { setPlaying(false); setFrame(lastFrame); }}
        onError={() => { setPlaying(false); setFailed(true); }}
      />
      <div className="shot-transport">
        <button className="shot-play" type="button" onClick={togglePlayback} aria-label={playLabel}>
          <Icon size={17} aria-hidden />
        </button>
        <input
          className="shot-scrubber" type="range" min={0} max={lastFrame} step={1} value={frame}
          style={{ backgroundImage: `url("${shot.strip}")` }}
          aria-label={shot.scrub} aria-valuetext={frameText} onChange={(event) => scrub(event.currentTarget.valueAsNumber)}
        />
        <span aria-hidden className="shot-counter meta-mono">
          {String(frame + 1).padStart(2, "0")} / {shot.frames}
        </span>
        <div className="shot-endpoints" aria-hidden>
          <span>{shot.before}</span><span>{shot.after}</span>
        </div>
      </div>
      <figcaption className="practice-credit flex items-baseline justify-between gap-2">
        <span>{project} · {shot.label}</span>
        <a href={shot.src} aria-label={shot.original} target="_blank" rel="noreferrer" className="shot-original">
          <ArrowUpRight aria-hidden size={16} />
        </a>
      </figcaption>
      {failed && <p role="status" className="text-sm text-muted-foreground">{shot.error}</p>}
    </figure>
  );
}
