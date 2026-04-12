import * as THREE from "three";

// Rotation constants
export const BODY_W = 5;
export const BODY_H = 6.5;
export const BODY_D = 0.6;
export const ROTATE_SPEED = 0.008;
export const DRAG_THRESHOLD_PX = 6;
export const RETURN_SMOOTH = 3;
export const MAX_TILT = 360;

// Keyboard constants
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
export const CONTENT_W = 11.0;

// ── Row Z centers (board center = 0) ─────────────────────────────────────────
// Rows are spaced 0.78 apart (MAIN_ROW_D 0.75 + gap 0.03).
// Adjust these numbers to move rows closer or further apart.
export const FN_ROW_Z = -2.15;
export const ROW_Z = [-1.48, -0.74, 0.06, 0.85, 1.63] as const;

export const KEY_D = MAIN_ROW_D - 0.04; // = 0.71  key depth (slightly narrower than slot)
export const FN_KEY_D = FN_D - 0.04; // = 0.36

export const BOARD_W = 11.7;
export const BOARD_D = 5.4;
export const BOARD_R = 0.5; // corner radius → adjust for more/less oval
export const BOARD_EXTR = 1.0; // raw extrusion depth (normalised away by deformation)
// Wedge — keep in sync with Key3D.tsx
export const B_Z_FRONT = 2.7;
export const B_FRONT_H = 0.12;
export const B_RISE = 0.13 / 5.35;
export const BOTTOM_BODY_DROP = 0.03; // adds flat side-wall body thickness
export const BOTTOM_BELLY = 0.018; // subtle underside convexity on top of body drop
export const EDGE_BELLY = 0.003; // keeps corners from looking too flat

// Logo constants
export const LOGO_Z = -2.36;
export const FLAT = -1.571; // perfectly horizontal

// BT lights constants
export const BT_COLORS = ["#52b97a", "#c8d0dc", "#c8d0dc"] as const;
export const BT_W = 0.16; // pill width
export const BT_D = 0.07; // pill depth
export const BT_EXTRUDE: THREE.ExtrudeGeometryOptions = {
  depth: 0.0002,
  bevelEnabled: true,
  bevelThickness: 0.002,
  bevelSize: 0.001,
  bevelSegments: 4,
};

// Back constants
export const BACK_PANEL_COLOR = "#F7F7F8";
export const BACK_LINE_COLOR = "#A8A8A8";
export const FOOT_COLOR = "#E6E7E9";

export const BACK_Y = -BOTTOM_BODY_DROP - 0.005;
export const OUTLINE_INSET = 0.01;

export const BATTERY_W = 3.5;
export const BATTERY_D = 0.5;
export const BATTERY_OUTLINE = 0.01;
export const BATTERY_BOTTOM_R = 0.2;
export const BATTERY_Z = -2.34;

export const FEET_POS = [
  [-5.32, -2.26],
  [5.32, -2.26],
  [-5.32, 2.26],
  [5.32, 2.26],
] as const;
export const FOOT_Y_OFFSET = 0.0035;
export const SIDE_SWITCH_Z = -2.08;
export const SIDE_LED_Z = -1.66;
export const SIDE_X = -BOARD_W / 2 - 0.002;

// Side constants
export const SIDE_RIM_EXTRUDE: THREE.ExtrudeGeometryOptions = {
  depth: 0.00001,
  bevelEnabled: false,
};
export const SIDE_COLOR_EXTRUDE: THREE.ExtrudeGeometryOptions = {
  depth: 0,
  bevelEnabled: false,
};
export const SIDE_BUTTON_EXTRUDE: THREE.ExtrudeGeometryOptions = {
  depth: 0.01,
  bevelEnabled: false,
};
export const SIDE_LED_EXTRUDE: THREE.ExtrudeGeometryOptions = {
  depth: 0.004,
  bevelEnabled: false,
};
