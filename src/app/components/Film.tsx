import { useRef, useState, type CSSProperties } from "react";
import { Play } from "lucide-react";

import type { ProjectMediaItem } from "../data/portfolio";
import { shared } from "../data/site-content.json";
import { mediaUrl } from "../lib/media-url";
import { posterUrl } from "../lib/responsive-image";

type FilmProps = {
  media: ProjectMediaItem;
  /** Names the film for assistive technology. */
  label: string;
  posterWidth: number;
  /** Layout of the frame: grid span, height or shape. */
  className?: string;
  /** Corners and edge of the picture itself. */
  videoClassName?: string;
  style?: CSSProperties;
  captionLabel?: string;
};

/** A film that rests as its poster with one play button. The browser's own
 *  controls appear once it has been started, so a page of films stays quiet. */
export function Film({ media, label, posterWidth, className = "", videoClassName = "", style, captionLabel }: FilmProps) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const start = async () => {
    setStarted(true);
    try {
      await video.current?.play();
    } catch {
      // Playback was refused; the controls are now showing for another try.
    }
  };

  return (
    <div className={`film ${className}`} style={style}>
      <video
        ref={video}
        src={mediaUrl(media.src)}
        poster={posterUrl(media.poster, posterWidth)}
        controls={started}
        playsInline
        preload="none"
        aria-label={label}
        onPlay={() => setStarted(true)}
        className={`block h-full w-full bg-black object-contain ${videoClassName}`}
      >
        {media.captions && captionLabel && (
          <track kind="captions" src={media.captions} srcLang="en" label={captionLabel} default />
        )}
      </video>
      {!started && (
        <button type="button" className="film-play" aria-label={`${shared.playFilm} ${label}`} onClick={start}>
          <span aria-hidden="true"><Play className="size-4 translate-x-px fill-current" /></span>
        </button>
      )}
    </div>
  );
}
