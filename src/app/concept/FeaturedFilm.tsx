import { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { ArrowRight, Play } from "lucide-react";
import { ResponsiveImage } from "../components/ResponsiveImage";
import { home } from "../data/site-content.json";
import { portfolioProjects } from "../data/portfolio";

const feature = home.hero.film;
const project = portfolioProjects.find((item) => item.slug === feature.project);
const film = project?.media?.find((item) => item.type === "video" && item.src === feature.src);

export function FeaturedFilm() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activated, setActivated] = useState(false);
  const [failed, setFailed] = useState(false);
  const [params] = useSearchParams();
  const studyOpen = params.has("study");
  const playRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !activated) return;
    video.focus({ preventScroll: true });
    const pause = () => { if (!video.paused) video.pause(); };
    const onVisibility = () => { if (document.hidden) pause(); };
    const observer = typeof IntersectionObserver === "undefined" ? null : new IntersectionObserver(([entry]) => {
      if (entry && !entry.isIntersecting && !document.fullscreenElement) pause();
    });
    observer?.observe(video);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      pause();
    };
  }, [activated]);

  useEffect(() => {
    if (failed) playRef.current?.focus({ preventScroll: true });
  }, [failed]);

  useEffect(() => {
    const video = videoRef.current;
    if (studyOpen && video && !video.paused) video.pause();
  }, [studyOpen]);

  if (!film || !project) return null;
  const studyParams = new URLSearchParams(params);
  studyParams.set("study", project.slug);
  const play = () => {
    const video = videoRef.current;
    if (!video) return;
    setFailed(false);
    setActivated(true);
    video.src = film.src;
    // Start in the original user gesture, including on mobile Safari.
    void video.play().catch((reason: unknown) => {
      if (reason instanceof DOMException && reason.name === "AbortError") return;
      if (reason instanceof DOMException && reason.name === "NotAllowedError") return;
      setActivated(false);
      setFailed(true);
    });
  };

  return (
    <figure className="featured-film">
      <div className="feature-screen">
        <video ref={videoRef} controls={activated} playsInline preload="none"
          aria-label={film.alt ?? project.title} aria-hidden={!activated} tabIndex={activated ? 0 : -1}
          onError={() => { setActivated(false); setFailed(true); }}>
          {film.captions && <track src={film.captions} kind="captions" srcLang="en" default />}
        </video>
        {!activated && (
          <button type="button" className="film-poster" ref={playRef} aria-label={feature.playLabel} onClick={play}>
            <ResponsiveImage src={feature.still} alt="" fetchPriority="high"
              sizes="(min-width: 1152px) 704px, (min-width: 640px) 62vw, 100vw" />
            <span className="film-play" aria-hidden>
              <Play size={16} fill="currentColor" />{feature.play}<span>{feature.runtime}</span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="film-caption">
        <Link id="featured-study" className="film-title" to={{ search: studyParams.toString() }}
          state={{ studyOrigin: "feature" }} preventScrollReset aria-label={feature.studyLabel}>
          {project.title}<ArrowRight size={16} aria-hidden />
        </Link>
        <span className="film-credit">{feature.credit}</span>
      </figcaption>
      {failed && <p role="status" className="mt-1 text-sm text-foreground">{feature.error}</p>}
    </figure>
  );
}
