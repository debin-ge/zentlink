// Small shared bits for the mobile mockups. The Zentlink mark is the app icon
// (packages/website/public/favicon.svg) with the plate dropped, so it can be
// tinted and placed on any tile. Tile fills are the app's identity palette —
// packages/app/src/styles/identity-colors.ts — surfaced as
// `--color-mock-tile-*` tokens in styles.css.

import { ZENTLINK_CELLS } from "../icons";

export function ZentlinkMark({ size = 20, className }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="-65 -65 520 520"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      {ZENTLINK_CELLS.map(([x, y, opacity]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="70" height="70" rx="16" fillOpacity={opacity} />
      ))}
    </svg>
  );
}

/** A hashed identity tile — one letter on a muted identity fill. */
export function LetterTile({
  letter,
  tone,
}: {
  letter: string;
  tone: "red" | "violet" | "amber" | "teal";
}) {
  return (
    <span
      className={`flex size-[18px] shrink-0 items-center justify-center rounded-[5px] text-[10px] font-semibold text-white ${TILE_TONE[tone]}`}
    >
      {letter}
    </span>
  );
}

const TILE_TONE = {
  red: "bg-mock-tile-red",
  violet: "bg-mock-tile-violet",
  amber: "bg-mock-tile-amber",
  teal: "bg-mock-tile-teal",
} as const;

/** The Zentlink project tile — white pixel Z on the black app plate. */
export function ZentlinkTile() {
  return (
    <span className="flex size-[18px] shrink-0 items-center justify-center rounded-[5px] bg-black text-white">
      <ZentlinkMark size={14} />
    </span>
  );
}
