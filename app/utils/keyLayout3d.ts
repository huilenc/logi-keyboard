import { fourRowsKeys, type Keys } from "./keyboardKeys";

// ── Board ─────────────────────────────────────────────────────────────────────
export const BOARD = { w: 12, h: 0.3, d: 5.8 };

// ── Key heights (total = straight + 2 × bevel, see Key3D.tsx) ────────────────
export const KEY_H_MAIN = 0.2;
export const KEY_H_FN = 0.2;

// ── Row depths ────────────────────────────────────────────────────────────────
export const FN_D = 0.4; // function-key row depth
export const MAIN_ROW_D = 0.75; // each of the 5 main rows

// ── Horizontal gap between keys in the same row ───────────────────────────────
export const H_GAP = 0.07;

// ── Usable width ──────────────────────────────────────────────────────────────
const CONTENT_W = 11.0;

// ── Row Z centers (board center = 0) ─────────────────────────────────────────
// Rows are spaced 0.78 apart (MAIN_ROW_D 0.75 + gap 0.03).
// Adjust these numbers to move rows closer or further apart.
export const FN_ROW_Z = -2.15;
export const ROW_Z = [-1.48, -0.74, 0.06, 0.85, 1.63] as const;

// ── Key flex widths ───────────────────────────────────────────────────────────
export const KEY_FLEX: Record<string, number> = {
  backspace: 1.8,
  tab: 1.5,
  "caps-lock": 1.8,
  enter: 2.1,
  "shift-left": 2.5,
  "shift-right": 2.5,
  space: 6.0,
  _arrow_cluster: 2.8,
};

// ── Key position computation ──────────────────────────────────────────────────
export interface KeyPos {
  key: Keys;
  x: number;
  z: number;
  w: number;
  d: number;
  isCircular: boolean;
}

export function computeRowPositions(
  keys: Keys[],
  z: number,
  keyD: number,
): KeyPos[] {
  const flexes = keys.map((k) => KEY_FLEX[k.id] ?? 1);
  const totalFlex = flexes.reduce((a, b) => a + b, 0);
  const totalGaps = (keys.length - 1) * H_GAP;
  const unitW = (CONTENT_W - totalGaps) / totalFlex;

  let cursor = -CONTENT_W / 2;
  return keys.map((k, i) => {
    const w = flexes[i] * unitW;
    const x = cursor + w / 2;
    cursor += w + H_GAP;
    return { key: k, x, z, w, d: keyD, isCircular: KEY_FLEX[k.id] == null };
  });
}

// ── Arrow cluster sub-positions ───────────────────────────────────────────────
export interface ArrowPos {
  x: number;
  z: number;
  w: number;
  d: number;
}

export function arrowPositions(
  clusterX: number,
  clusterW: number,
  clusterZ: number,
  rowD: number,
): ArrowPos[] {
  // Each arrow tile is 1/3 of the cluster width (minus 2 gaps)
  const arrowW = (clusterW - 2 * H_GAP) / 3;

  // Top tile is the upper half, bottom tiles are the lower half
  const halfD = rowD / 2;
  const arrowD = halfD - 0.04; // small inset so tiles don't touch

  // Z centers: top tile sits in the upper half, bottom tiles in the lower half
  const topZ = clusterZ - halfD / 2;
  const botZ = clusterZ + halfD / 2;

  // X centers for the three columns
  const leftX = clusterX - clusterW / 2 + arrowW / 2;
  const midX = leftX + arrowW + H_GAP;
  const rightX = midX + arrowW + H_GAP;

  return [
    {
      x: midX,
      z: topZ,
      w: arrowW,
      d: arrowD,
    },
    {
      x: leftX,
      z: botZ,
      w: arrowW,
      d: arrowD,
    },
    {
      x: midX,
      z: botZ,
      w: arrowW,
      d: arrowD,
    },
    {
      x: rightX,
      z: botZ,
      w: arrowW,
      d: arrowD,
    },
  ];
}

export const numberRowKeys = fourRowsKeys.slice(0, 14); // ` 1 2 3 4 5 6 7 8 9 0 - = back
export const qwertyRowKeys = fourRowsKeys.slice(14, 28); // tab Q W E R T Y U I O P [ ] \
export const asdfRowKeys = fourRowsKeys.slice(28, 41); // caps A S D F G H J K L ; ' enter
export const zxcvRowKeys = fourRowsKeys.slice(41, 53); // shift Z X C V B N M , . / shift
