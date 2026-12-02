import Svg, { Rect } from "react-native-svg";
import { useUnistyles } from "react-native-unistyles";

// The Zentlink mark: a Z on a 5x5 pixel grid, listed in stroke order. Cells
// brighten along the stroke and the last one is the cursor. Source of truth for
// the geometry is brand/logo/build.py; keep the two in sync.
const CELL = 70;
const STEP = 80;
const CELL_RADIUS = 16;
const CELL_INDEXES: ReadonlyArray<readonly [row: number, col: number]> = [
  [0, 0],
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [1, 3],
  [2, 2],
  [3, 1],
  [4, 0],
  [4, 1],
  [4, 2],
  [4, 3],
  [4, 4],
];

export const ZENTLINK_LOGO_VIEW_BOX = "-65 -65 520 520";

export const ZENTLINK_LOGO_CELLS = CELL_INDEXES.map(([row, col], index) => {
  const isCursor = index === CELL_INDEXES.length - 1;
  const opacity = isCursor
    ? 1
    : Math.round((0.38 + (0.62 * index) / (CELL_INDEXES.length - 2)) * 100) / 100;
  return { x: col * STEP, y: row * STEP, size: CELL, radius: CELL_RADIUS, opacity };
});

/** The mark as a standalone SVG string, for CSS masks and data URIs. */
export function zentlinkLogoSvgMarkup(size: number, fill: string): string {
  const rects = ZENTLINK_LOGO_CELLS.map(
    (cell) =>
      `<rect x='${cell.x}' y='${cell.y}' width='${cell.size}' height='${cell.size}' rx='${cell.radius}' fill='${fill}' fill-opacity='${cell.opacity}'/>`,
  ).join("");
  return `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}' viewBox='${ZENTLINK_LOGO_VIEW_BOX}'>${rects}</svg>`;
}

interface ZentlinkLogoProps {
  size?: number;
  color?: string;
}

export function ZentlinkLogo({ size = 64, color }: ZentlinkLogoProps) {
  const { theme } = useUnistyles();
  const fill = color ?? theme.colors.foreground;

  return (
    <Svg width={size} height={size} viewBox={ZENTLINK_LOGO_VIEW_BOX} fill="none">
      {ZENTLINK_LOGO_CELLS.map((cell) => (
        <Rect
          key={`${cell.x}-${cell.y}`}
          x={cell.x}
          y={cell.y}
          width={cell.size}
          height={cell.size}
          rx={cell.radius}
          fill={fill}
          fillOpacity={cell.opacity}
        />
      ))}
    </Svg>
  );
}
