import type { CSSProperties } from "react";
import { AbsoluteFill, Easing, Html5Video, Img, Loop, Sequence, interpolate, useCurrentFrame } from "remotion";

import { FPS, OVERLAP, SLOTS, layoutFor, schedule, type Print, type Rect, type SlotId, type Variant } from "./layout";

const file = (name: string, extension: string) => `/masthead/${name}.${extension}`;
const fill: CSSProperties = { position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" };

/** One piece of work, laid on the page over the one before it. */
function Landing({ print }: { print: Print }) {
  const frame = useCurrentFrame();
  const settle = interpolate(frame, [0, OVERLAP], [0, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const opacity = interpolate(frame, [0, 7], [0, 1], { extrapolateRight: "clamp" });
  const still = print.kind === "still" ? file(print.name, "webp") : file(print.name, "jpg");
  const film = <Html5Video src={file(print.name, "mp4")} muted style={fill} />;
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        borderRadius: 6,
        opacity,
        transform: `translateY(${(1 - settle) * 20}px) scale(${1.04 - 0.04 * settle})`,
        boxShadow: `0 ${10 - 8 * settle}px ${28 - 20 * settle}px rgba(25, 23, 20, ${0.26 - 0.16 * settle})`,
        background: "#191714",
      }}
    >
      {/* The still shows first and stays under the film while it loads. */}
      <Img src={still} alt="" style={fill} />
      {print.kind === "clip" && film}
      {print.kind === "loop" && <Loop durationInFrames={3 * FPS} layout="none">{film}</Loop>}
    </div>
  );
}

function Slot({ id, rect }: { id: SlotId; rect: Rect }) {
  return (
    <div style={{ position: "absolute", left: rect.x, top: rect.y, width: rect.w, height: rect.h }}>
      {schedule(id).map(({ print, from, frames }) => (
        <Sequence key={`${print.name}:${from}`} from={from} durationInFrames={frames} layout="none">
          <Landing print={print} />
        </Sequence>
      ))}
    </div>
  );
}

export type MastheadCompositionProps = { variant: Variant };

/** Work arriving on the page: no frame and no ground of its own, so the paper
 *  behind it is the site's. */
export function MastheadComposition({ variant }: MastheadCompositionProps) {
  const { rects } = layoutFor(variant);
  const ids = Object.keys(SLOTS) as SlotId[];
  return (
    <AbsoluteFill>
      {ids.map((id) => <Slot key={id} id={id} rect={rects[id]} />)}
    </AbsoluteFill>
  );
}
