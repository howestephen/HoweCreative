import type { CSSProperties } from "react";
import { AbsoluteFill, Html5Video, Img, Sequence, useCurrentFrame } from "remotion";

import { FILM_START, TOTAL_FRAMES, ease, films, uncxPose, type Variant } from "./layout";

const fill: CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain" };
const shots = [
  "/case-studies/quiver/archer-full-draw-close.webp",
  "/case-studies/quiver/archer-portrait.webp",
  "/case-studies/quiver/plate-palisade-arrow.webp",
  "/case-studies/quiver/bow-detail.webp",
];

/** All 49 films travel as separate objects, using one source image. */
function UncxWall({ variant, still }: MastheadCompositionProps) {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      {films.map((film, index) => {
        const { x, y, width, opacity, rotate } = uncxPose(frame, index, variant);
        if (opacity <= 0) return null;
        return (
          <div
            key={index}
            data-film={index}
            style={{
              position: "absolute", width: film.width, height: film.height,
              transform: `translate3d(${x}px, ${y}px, 0) rotate(${rotate}deg) scale(${width / film.width})`,
              transformOrigin: "0 0", opacity, borderRadius: 2, overflow: "hidden",
              backgroundImage: "url(/masthead/uncx-film-atlas.webp)",
              backgroundRepeat: "no-repeat",
              backgroundPosition: `-${film.x}px -${film.y}px`,
            }}
          >
            {!still && index === 0 && frame < 49 && (
              <Html5Video src="/masthead/uncx-token-minter.mp4" muted
                style={{ ...fill, objectFit: "cover", opacity: 1 - ease(frame, 29, 48) }} />
            )}
          </div>
        );
      })}
    </AbsoluteFill>
  );
}

function Quiver({ variant, still }: MastheadCompositionProps) {
  const frame = useCurrentFrame();
  const wide = variant === "wide";
  const flight = ease(frame, 0, 25);
  const leadWidth = wide ? 459 : 305;
  const leadX = wide ? 618 : 23;
  const leadY = wide ? 21 : 1;
  const stripY = wide ? 400 : 182;
  const stripW = wide ? 216 : 77;
  const stripStart = wide ? 76 : 14;
  return (
    <AbsoluteFill>
      <div data-quiver-lead="" style={{
        position: "absolute", width: leadWidth, aspectRatio: "16 / 9", opacity: flight,
        transform: `translate3d(${leadX + 132 * (1 - flight)}px, ${leadY + 20 * (1 - flight)}px, 0) rotate(${-3 * (1 - flight)}deg)`,
        borderRadius: 4, overflow: "hidden", background: "#191714",
      }}>
        <Img src="/masthead/quiver.jpg" alt="" style={fill} />
        {!still && <Sequence from={8} durationInFrames={105} layout="none">
          <Html5Video src="/masthead/quiver.mp4" muted style={{ ...fill, opacity: ease(frame, 8, 16) * (1 - ease(frame, 99, 110)) }} />
        </Sequence>}
      </div>
      {shots.map((shot, index) => {
        const progress = ease(frame, 14 + index * 7, 44 + index * 5);
        const x = stripStart + index * (stripW + (wide ? 21 : 8));
        return <div key={shot} data-quiver-shot="" style={{
          position: "absolute", width: stripW, aspectRatio: "16 / 9", opacity: progress,
          transform: `translate3d(${x + 88 * (1 - progress)}px, ${stripY + 18 * (1 - progress)}px, 0)`,
          overflow: "hidden", borderRadius: 3, background: "#191714",
        }}>
          <Img src={shot} alt="" style={{ ...fill, objectFit: "cover" }} />
        </div>;
      })}
    </AbsoluteFill>
  );
}

export type MastheadCompositionProps = { variant: Variant; still: boolean };

export function MastheadComposition(props: MastheadCompositionProps) {
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Sequence durationInFrames={FILM_START + 9} layout="none">
        <UncxWall {...props} />
      </Sequence>
      <Sequence from={FILM_START} durationInFrames={TOTAL_FRAMES - FILM_START} layout="none">
        <Quiver {...props} />
      </Sequence>
    </AbsoluteFill>
  );
}
