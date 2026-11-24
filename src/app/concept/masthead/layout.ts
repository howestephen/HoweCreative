import atlas from "./uncx-film-atlas.json";

export const FPS = 30;
export const TOTAL_FRAMES = 360;
export const RESTING_FRAME = 167;
export const PHONE_RESTING_FRAME = 136;
export const FILM_START = 226;
export const BANK_START = 88;
const BANK_LENGTH = 35;
const PHONE_BANK_SIZE = 13;

export type Variant = "wide" | "tall";
type Pose = { x: number; y: number; width: number; opacity: number; rotate: number };

export const layoutFor = (variant: Variant) => variant === "wide"
  ? { width: 1104, height: 600 }
  : { width: 360, height: 251 };

export const films = atlas.map(([x, y, width, height]) => ({ x: x!, y: y!, width: width!, height: height! }));

export function ease(frame: number, from: number, to: number) {
  const progress = Math.max(0, Math.min(1, (frame - from) / (to - from)));
  return progress < 0.5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2;
}

const pose = (x: number, y: number, width: number, rotate = 0, opacity = 1): Pose => ({ x, y, width, rotate, opacity });

function mix(from: Pose, to: Pose, amount: number): Pose {
  const lerp = (start: number, end: number) => start + (end - start) * amount;
  return {
    x: lerp(from.x, to.x), y: lerp(from.y, to.y), width: lerp(from.width, to.width),
    rotate: lerp(from.rotate, to.rotate), opacity: lerp(from.opacity, to.opacity),
  };
}

function fittedCell(index: number, x: number, y: number, width: number, height: number): Pose {
  const film = films[index]!;
  const fit = Math.min(width, height * film.width / film.height);
  return pose(x + (width - fit) / 2, y + (height - fit * film.height / film.width) / 2, fit);
}

function wideWall(index: number): Pose {
  // The top two rows live beside the copy. Three wider rows gather beneath it.
  if (index < 16) return fittedCell(index, 552 + index % 8 * 68, 47 + Math.floor(index / 8) * 59, 62, 53);
  const lower = index - 16;
  return fittedCell(index, 12 + lower % 11 * 99, 400 + Math.floor(lower / 11) * 65, 93, 59);
}

function phoneWall(frame: number, index: number): Pose {
  const bank = Math.floor(index / PHONE_BANK_SIZE);
  const cell = index % PHONE_BANK_SIZE;
  const start = BANK_START + bank * BANK_LENGTH;
  const entry = ease(frame, start - 14 + cell % 4 * 2, start + 4 + cell % 4 * 2);
  const exit = ease(frame, start + BANK_LENGTH - 11 + cell % 3, start + BANK_LENGTH + 2 + cell % 3);
  const x = 4 + cell % 5 * 71;
  const y = 26 + Math.floor(cell / 5) * 61;
  const cellPose = fittedCell(index, x, y, 66, 53);
  return { ...cellPose, x: cellPose.x + 56 * (1 - entry) - 70 * exit,
    y: cellPose.y + 9 * (1 - entry), opacity: entry * (1 - exit) };
}

export function uncxPose(frame: number, index: number, variant: Variant): Pose {
  const wide = variant === "wide";
  const firstTwo = index < 2;
  const entrance = (index % 4) * 2 + Math.floor(index / 4) * 2;
  const leadPose = wide
    ? pose(560 + index * 241, 43 + index * 115, 284 - index * 29, index === 0 ? -3 : 3)
    : pose(15 + index * 174, 33 + index * 37, 165, index === 0 ? -4 : 3);
  const burst = wide
    ? pose(565 + index % 4 * 132 - Math.floor(index / 4) * 65, 42 + Math.floor(index / 4) * 99, 124, index % 3 - 1)
    : pose(8 + index % 4 * 88, 24 + Math.floor(index / 4) * 87, 81, index % 3 - 1);
  const firstPosition = firstTwo ? leadPose : burst;
  const enter = ease(frame, (firstTwo ? 0 : 34) + entrance, (firstTwo ? 33 : 66) + entrance);
  const assemble = ease(frame, 32 + entrance, 69 + entrance);
  const expand = ease(frame, 70 + entrance, (wide ? 113 : 102) + entrance);
  const target = wide ? wideWall(index) : phoneWall(frame, index);
  const leaving = wide ? ease(frame, 198 + index % 8, 226 + index % 8) : 0;

  if (index >= 8) {
    if (!wide) return target;
    return { ...target, x: target.x + (1 - expand) * 165 - leaving * 202, y: target.y + (1 - expand) * 30,
      opacity: expand * (1 - leaving) };
  }

  const opening = mix({ ...firstPosition, x: firstPosition.x + 96, y: firstPosition.y + 26, opacity: 0 }, firstPosition, enter);
  const gathered = mix(opening, burst, assemble);
  const expanded = mix(gathered, target, expand);
  return { ...expanded, x: expanded.x - leaving * 202, opacity: expanded.opacity * (1 - leaving) };
}

export function copyPose(frame: number, line: number, variant: Variant) {
  const start = [0, 4, 11, 17][line] ?? 0;
  const arrival = 1 - ease(frame, start, start + 27);
  const lift = ease(frame, 62 + line * 2, 100 + line * 2) - ease(frame, 174, 204);
  const turn = ease(frame, 200 + line * 2, 232 + line * 2) - ease(frame, 269, 312);
  const accent = line === 2;
  const summary = line === 3;
  const narrow = variant === "tall";
  return {
    x: arrival * (accent ? -4 : 5) + lift * (accent ? (narrow ? 10 : 34) : -3) + turn * (accent ? (narrow ? -6 : -14) : 2),
    y: arrival * (summary ? 10 : 19) - lift * (accent ? 4 : 2) + turn * (accent ? 8 : 3),
    rotate: arrival * (accent ? -3 : 1) - lift * (accent ? (narrow ? 2.5 : 4) : 0) + turn * (accent ? 2 : 0),
    opacity: 1 - arrival * (summary ? 0.07 : 0.4),
  };
}
