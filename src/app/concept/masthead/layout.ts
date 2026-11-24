/** The masthead composition's geometry and timing. Pure data and arithmetic,
 *  so the layout can be checked without a browser. */

export const FPS = 30;
/** One full cycle. Every slot's prints add up to this, so the loop has no seam. */
export const TOTAL_FRAMES = 660;
/** A new print lands over the last one for this many frames. */
export const OVERLAP = 18;

export type Variant = "wide" | "tall";
export type SlotId = "lead" | "loops" | "posts" | "films" | "renders";
export type Rect = { x: number; y: number; w: number; h: number };

export type Print = {
  /** File name under /masthead, without extension. */
  name: string;
  kind: "clip" | "loop" | "still";
  /** Frames this print stays on top. */
  frames: number;
  label: string;
};

const clip = (name: string, frames: number, label: string): Print => ({ name, kind: "clip", frames, label });
const loop = (name: string, label: string): Print => ({ name, kind: "loop", frames: 165, label });
const still = (name: string, frames: number, label: string): Print => ({ name, kind: "still", frames, label });

/** Only the first two slots hold moving clips, so two films decode at once. */
export const SLOTS: Record<SlotId, { aspect: number; offset: number; prints: Print[] }> = {
  lead: {
    aspect: 16 / 9,
    offset: 0,
    prints: [
      clip("quiver", 150, "Quiver launch film"),
      clip("uncx-token-minter", 190, "UNCX Token Minter launch film"),
      clip("tombland", 190, "Tombland music video"),
      clip("dancing-robot", 130, "Dancing Robot character animation"),
    ],
  },
  loops: {
    aspect: 1,
    offset: 40,
    prints: [0, 1, 2, 3].map((n) => loop(`loop-${n}`, "UNCX 3D motion library loop")),
  },
  posts: {
    aspect: 3 / 4,
    offset: 85,
    prints: [
      still("solana-flows", 132, "Solana Diary liquidity flows post"),
      still("sapien-chart", 132, "Sapien chart design"),
      still("solana-trending", 132, "Solana Diary trending tokens post"),
      still("sapien-graduation", 132, "Sapien graduation design"),
      still("solana-holders", 132, "Solana Diary holder growth post"),
    ],
  },
  films: {
    aspect: 16 / 9,
    offset: 120,
    prints: [
      still("film-pancakeswap-infinity", 165, "UNCX PancakeSwap Infinity film"),
      still("film-eoy-2025-roundup", 165, "UNCX 2025 roundup film"),
      still("film-aerodrome-update", 165, "UNCX Aerodrome update film"),
      still("film-disperser-app-release", 165, "UNCX Disperser release film"),
    ],
  },
  renders: {
    aspect: 1,
    offset: 20,
    prints: [
      still("render-lock-solana-2026", 165, "UNCX Solana lock render"),
      still("render-token-tower", 165, "UNCX token tower render"),
      still("render-vesting-wallet", 165, "UNCX vesting wallet render"),
      still("render-future-of-fundraising", 165, "UNCX fundraising render"),
    ],
  },
};

/** A row of prints that fills `width` exactly at one height. */
function row(ids: SlotId[], x: number, y: number, width: number, gap: number): [number, Partial<Record<SlotId, Rect>>] {
  const height = (width - gap * (ids.length - 1)) / ids.reduce((sum, id) => sum + SLOTS[id].aspect, 0);
  const rects: Partial<Record<SlotId, Rect>> = {};
  let left = x;
  for (const id of ids) {
    const w = height * SLOTS[id].aspect;
    rects[id] = { x: left, y, w, h: height };
    left += w + gap;
  }
  return [height, rects];
}

export type Layout = { width: number; height: number; rects: Record<SlotId, Rect>; copy: Rect | null };

/** Wide: the prints wrap a clear area at the top left, where the page sets the
 *  headline. Tall: three full-width rows under the headline. */
export function layoutFor(variant: Variant): Layout {
  if (variant === "wide") {
    const width = 1104, gap = 12, copyWidth = 520;
    const rightX = copyWidth + gap, rightWidth = width - rightX;
    const [leadHeight, lead] = row(["lead"], rightX, 0, rightWidth, gap);
    const [pairHeight, pair] = row(["loops", "posts"], rightX, leadHeight + gap, rightWidth, gap);
    const height = leadHeight + gap + pairHeight;
    const [baseHeight, base] = row(["films", "renders"], 0, 0, copyWidth, gap);
    const baseY = height - baseHeight;
    const rects = { ...lead, ...pair, ...base } as Record<SlotId, Rect>;
    rects.films = { ...rects.films, y: baseY };
    rects.renders = { ...rects.renders, y: baseY };
    return { width, height, rects, copy: { x: 0, y: 0, w: copyWidth, h: baseY - gap } };
  }
  const width = 690, gap = 16;
  const [leadHeight, lead] = row(["lead"], 0, 0, width, gap);
  const [pairHeight, pair] = row(["loops", "posts"], 0, leadHeight + gap, width, gap);
  const [baseHeight, base] = row(["films", "renders"], 0, leadHeight + pairHeight + gap * 2, width, gap);
  return { width, height: leadHeight + pairHeight + baseHeight + gap * 2, rects: { ...lead, ...pair, ...base } as Record<SlotId, Rect>, copy: null };
}

export type Showing = { print: Print; from: number; frames: number };

/** When each print of a slot lands and how long it lasts. A print that runs
 *  past the end of the cycle is listed twice, so the loop restarts with it
 *  already in place and under the first new arrival. */
export function schedule(id: SlotId): Showing[] {
  const { prints, offset } = SLOTS[id];
  const out: Showing[] = [];
  let start = offset;
  for (const print of prints) {
    const from = start % TOTAL_FRAMES, frames = print.frames + OVERLAP;
    if (from + frames > TOTAL_FRAMES) out.push({ print, from: from - TOTAL_FRAMES, frames });
    out.push({ print, from, frames });
    start += print.frames;
  }
  return out.sort((a, b) => a.from - b.from);
}
