"use client";

import {
  arrowKeys,
  firstRowKeys,
  Keys,
  lastRowKeys,
} from "@/app/utils/keyboardKeys";
import {
  asdfRowKeys,
  numberRowKeys,
  qwertyRowKeys,
  zxcvRowKeys,
} from "@/app/utils/keyFunc";
import {
  arrowPositions,
  computeRowPositions,
  FN_D,
  FN_ROW_Z,
  MAIN_ROW_D,
  ROW_Z,
} from "@/app/utils/keyLayout3d";
import { Html } from "@react-three/drei";
import { memo, useMemo, useRef } from "react";
import * as THREE from "three";
import { Key3D, wedgeBoardY } from "./Key3D";

const KEY_D = MAIN_ROW_D - 0.04; // = 0.71  key depth (slightly narrower than slot)
const FN_KEY_D = FN_D - 0.04; // = 0.36

// ── Wedge board ───────────────────────────────────────────────────────────────
// The board footprint is a rounded rectangle (large oval corners from above).
// The wedge shape (front thin, back thick) is created by deforming the vertices
// after extrusion: bottom face stays at Y=0, top face varies by Z.
//
// Board dimensions in world space:
//   X: -5.2 … +5.2  (width  = 10.4)
//   Z: -2.7 … +2.7  (depth  =  5.4,  front = +Z, back = -Z)
//   Y: 0 (bottom, flat) → topH(z) (top, wedge)
//
// topH must match Key3D.tsx: FRONT_H=0.12, RISE=0.13/5.35
const BOARD_W = 11.7;
const BOARD_D = 5.4;
const BOARD_R = 0.5; // corner radius → adjust for more/less oval
const BOARD_EXTR = 1.0; // raw extrusion depth (normalised away by deformation)
// Wedge — keep in sync with Key3D.tsx
const B_Z_FRONT = 2.7;
const B_FRONT_H = 0.12;
const B_RISE = 0.13 / 5.35;
const BOTTOM_BODY_DROP = 0.03; // adds flat side-wall body thickness
const BOTTOM_BELLY = 0.018; // subtle underside convexity on top of body drop
const EDGE_BELLY = 0.003; // keeps corners from looking too flat

// Rounded-rectangle shape in the XY plane (footprint before rotation)
function makeBoardFootprint(w: number, d: number, r: number): THREE.Shape {
  const hw = w / 2;
  const hd = d / 2;
  const s = new THREE.Shape();
  s.moveTo(-hw + r, -hd);
  s.lineTo(hw - r, -hd);
  s.absarc(hw - r, -hd + r, r, -1.571, 0, false); // bottom-right
  s.lineTo(hw, hd - r);
  s.absarc(hw - r, hd - r, r, 0, 1.571, false); // top-right
  s.lineTo(-hw + r, hd);
  s.absarc(-hw + r, hd - r, r, 1.571, 3.1416, false); // top-left
  s.lineTo(-hw, -hd + r);
  s.absarc(-hw + r, -hd + r, r, 3.1416, 4.7124, false); // bottom-left
  return s;
}

function makeBoardGeom(): THREE.BufferGeometry {
  const shape = makeBoardFootprint(BOARD_W, BOARD_D, BOARD_R);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: BOARD_EXTR,
    bevelEnabled: false,
  });

  // Rx(-π/2): shape-X → world-X, shape-Y → world-(-Z), extrusion → world-Y
  geo.applyMatrix4(new THREE.Matrix4().makeRotationX(-1.5708));

  // Deform:
  // 1) keep the top wedge profile
  // 2) add underside body thickness (flat body between top and bottom)
  // 3) add a slight belly near the underside
  const pos = geo.getAttribute("position") as THREE.BufferAttribute;
  for (let i = 0; i < pos.count; i++) {
    const wx = pos.getX(i);
    const wz = pos.getZ(i);
    const wy = pos.getY(i);
    const topH = B_FRONT_H + (B_Z_FRONT - wz) * B_RISE;
    const t = wy / BOARD_EXTR;
    let y = t * topH - (1 - t) * BOTTOM_BODY_DROP;

    // Apply only very close to the underside so top geometry remains untouched.
    if (t < 0.12) {
      const bellyFade = 1 - t / 0.12;
      const xMask = 1 - Math.min(1, Math.abs(wx) / (BOARD_W * 0.5));
      const zMask = 1 - Math.min(1, Math.abs(wz) / (BOARD_D * 0.5));
      const belly = (EDGE_BELLY + BOTTOM_BELLY * xMask * zMask) * bellyFade;
      y -= belly;
    }

    pos.setY(i, y);
  }
  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

const BOARD_GEOM = makeBoardGeom();

function WedgeBoard({ ref }: { ref: React.RefObject<THREE.Mesh> }) {
  return (
    <mesh ref={ref}>
      <primitive object={BOARD_GEOM} attach="geometry" />
      <meshStandardMaterial color="#FCFBFC" roughness={0.45} metalness={0} />
    </mesh>
  );
}

// ── Logo ──────────────────────────────────────────────────────────────────────
// LOGO_Z = -2.52 — behind the fn keys (which extend back to z ≈ -2.33)
const LOGO_Z = -2.36;
const FLAT = -1.571; // perfectly horizontal

function LogoLayer() {
  const logoY = useMemo(() => wedgeBoardY(LOGO_Z), []);
  return (
    <Html
      transform
      rotation={[FLAT, 0, 0]}
      position={[0, logoY + 0.1, LOGO_Z]}
      scale={0.018}
      center
      occlude={false}
    >
      <div
        style={{
          pointerEvents: "none",
          fontFamily: "var(--font-sofia), sans-serif",
          color: "#D7D7D7",
          fontSize: 26,
          fontWeight: 600,
          lineHeight: 1,
          userSelect: "none",
        }}
      >
        logi
      </div>
    </Html>
  );
}

const BT_W = 0.16; // pill width
const BT_D = 0.07; // pill depth
const BT_EXTRUDE: THREE.ExtrudeGeometryOptions = {
  depth: 0.0002,
  bevelEnabled: true,
  bevelThickness: 0.002,
  bevelSize: 0.001,
  bevelSegments: 4,
};
function makeBtShape() {
  const r = BT_D / 2;
  const half = (BT_W - BT_D) / 2;
  const s = new THREE.Shape();
  s.moveTo(-half, -r);
  s.lineTo(half, -r);
  s.absarc(half, 0, r, -1.571, 1.571, false);
  s.lineTo(-half, r);
  s.absarc(-half, 0, r, 1.571, 4.712, false);
  return s;
}
// One shape instance is fine — ExtrudeGeometry reads it, doesn't own it
const BT_SHAPE = makeBtShape();

const BT_COLORS = ["#52b97a", "#c8d0dc", "#c8d0dc"] as const;

const BtLight = memo(function BtLight({
  x,
  z,
  colorIdx,
}: {
  x: number;
  z: number;
  colorIdx: number;
}) {
  return (
    <mesh rotation={[FLAT, 0, 0]} position={[x, 0.239, z]}>
      <extrudeGeometry args={[BT_SHAPE, BT_EXTRUDE]} />
      <meshStandardMaterial
        color={BT_COLORS[colorIdx]}
        roughness={0.25}
        metalness={0.0}
        emissive={BT_COLORS[colorIdx]}
        emissiveIntensity={colorIdx === 0 ? 0.5 : 0.0}
      />
    </mesh>
  );
});

// ── Back Side Refinement ──────────────────────────────────────────────────────
const BACK_PANEL_COLOR = "#F7F7F8";
const BACK_LINE_COLOR = "#A8A8A8";
const FOOT_COLOR = "#E6E7E9";

const BACK_Y = -BOTTOM_BODY_DROP - 0.005;
const OUTLINE_INSET = 0.01;

const BATTERY_W = 3.5;
const BATTERY_D = 0.5;
const BATTERY_OUTLINE = 0.01;
const BATTERY_BOTTOM_R = 0.2;
const BATTERY_Z = -2.34;

const FEET_POS = [
  [-5.32, -2.26],
  [5.32, -2.26],
  [-5.32, 2.26],
  [5.32, 2.26],
] as const;
const SIDE_SWITCH_Z = -2.08;
const SIDE_LED_Z = -1.66;
const SIDE_X = -BOARD_W / 2 - 0.002;

function makeOutlineRingShape(
  outerW: number,
  outerD: number,
  outerR: number,
  inset: number,
) {
  const ring = makeBoardFootprint(outerW, outerD, outerR);
  const inner = makeBoardFootprint(
    outerW - inset * 2,
    outerD - inset * 2,
    Math.max(0.01, outerR - inset),
  );
  ring.holes.push(inner);
  return ring;
}

function makeBottomRoundedRectShape(w: number, d: number, bottomR: number) {
  const r = Math.min(bottomR, w * 0.5, d * 0.5);
  const hw = w * 0.5;
  const hd = d * 0.5;
  const s = new THREE.Shape();

  // Top corners are square; only the bottom corners are rounded.
  s.moveTo(-hw, -hd);
  s.lineTo(hw, -hd);
  s.lineTo(hw, hd - r);
  s.absarc(hw - r, hd - r, r, 0, Math.PI / 2, false);
  s.lineTo(-hw + r, hd);
  s.absarc(-hw + r, hd - r, r, Math.PI / 2, Math.PI, false);
  s.lineTo(-hw, -hd);

  return s;
}

function makeRoundedRectShape(w: number, h: number, r: number) {
  const hw = w * 0.5;
  const hh = h * 0.5;
  const cr = Math.min(r, hw, hh);
  const s = new THREE.Shape();
  s.moveTo(-hw + cr, -hh);
  s.lineTo(hw - cr, -hh);
  s.absarc(hw - cr, -hh + cr, cr, -Math.PI / 2, 0, false);
  s.lineTo(hw, hh - cr);
  s.absarc(hw - cr, hh - cr, cr, 0, Math.PI / 2, false);
  s.lineTo(-hw + cr, hh);
  s.absarc(-hw + cr, hh - cr, cr, Math.PI / 2, Math.PI, false);
  s.lineTo(-hw, -hh + cr);
  s.absarc(-hw + cr, -hh + cr, cr, Math.PI, (3 * Math.PI) / 2, false);
  return s;
}

const BACK_BORDER_RING = makeOutlineRingShape(
  BOARD_W - 0.2,
  BOARD_D - 0.2,
  BOARD_R - 0.1,
  OUTLINE_INSET,
);

function makeBatteryShapes() {
  const outer = makeBottomRoundedRectShape(
    BATTERY_W + BATTERY_OUTLINE * 2,
    BATTERY_D + BATTERY_OUTLINE * 2,
    BATTERY_BOTTOM_R + BATTERY_OUTLINE,
  );
  const inner = makeBottomRoundedRectShape(
    BATTERY_W,
    BATTERY_D,
    BATTERY_BOTTOM_R,
  );
  outer.holes.push(inner);
  return { outerRing: outer, innerPanel: inner };
}

const BATTERY_SHAPES = makeBatteryShapes();

const BLACK_PANEL_SHAPE = makeBoardFootprint(
  BOARD_W - 0.02,
  BOARD_D - 0.02,
  BOARD_R - 0.01,
);

const BackPerimeterBorder = memo(function BackPerimeterBorder() {
  return (
    <group>
      <mesh
        position={[0, BACK_Y - 0.0006, 0]}
        rotation={[Math.PI / 2, 0, 0]}
        renderOrder={1}
      >
        <shapeGeometry args={[BLACK_PANEL_SHAPE]} />
        <meshStandardMaterial
          color={BACK_PANEL_COLOR}
          roughness={0.7}
          metalness={0}
        />
      </mesh>
      <mesh
        position={[0, BACK_Y - 0.001, 0]}
        rotation={[Math.PI / 2, 0, 0]}
        renderOrder={8}
      >
        <shapeGeometry args={[BACK_BORDER_RING]} />
        <meshStandardMaterial
          color={BACK_LINE_COLOR}
          roughness={1}
          metalness={0}
        />
      </mesh>
    </group>
  );
});

const BatteryPanel = memo(function BatteryPanel() {
  return (
    <group position={[0, BACK_Y - 0.001, BATTERY_Z]}>
      <mesh rotation={[Math.PI / 2, 0, 0]} renderOrder={3}>
        <shapeGeometry args={[BATTERY_SHAPES.outerRing]} />
        <meshStandardMaterial
          color={BACK_LINE_COLOR}
          roughness={1}
          metalness={0}
        />
      </mesh>

      <mesh
        position={[0, -0.0012, 0]}
        rotation={[Math.PI / 2, 0, 0]}
        renderOrder={4}
      >
        <shapeGeometry args={[BATTERY_SHAPES.innerPanel]} />
        <meshStandardMaterial
          color={BACK_PANEL_COLOR}
          roughness={0.55}
          metalness={0}
        />
      </mesh>

      <mesh position={[0, -0.0024, 0.36]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.95, 0.018]} />
        <meshStandardMaterial color="#989A9E" roughness={1} metalness={0} />
      </mesh>
    </group>
  );
});

const RubberFoot = memo(function RubberFoot({
  x,
  z,
}: {
  x: number;
  z: number;
}) {
  return (
    <group position={[x, BACK_Y, z]}>
      <mesh position={[0, -0.0015, 0]} renderOrder={4}>
        <cylinderGeometry args={[0.272, 0.09, 0.0025, 24]} />
        <meshStandardMaterial
          color={BACK_LINE_COLOR}
          roughness={1}
          metalness={0}
        />
      </mesh>
      <mesh position={[0, -0.0036, 0]} scale={[1, 0.08, 1]} renderOrder={5}>
        <sphereGeometry
          args={[0.234, 24, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]}
        />
        <meshStandardMaterial
          color={FOOT_COLOR}
          roughness={0.75}
          metalness={0.05}
        />
      </mesh>
    </group>
  );
});

const SIDE_RIM_SHAPE = makeRoundedRectShape(0.18, 0.14, 0.082);
const SIDE_COLOR_SHAPE = makeRoundedRectShape(0.1695, 0.127, 0.1);
const SIDE_BUTTON_SHAPE = makeRoundedRectShape(0.14, 0.13, 0.09);
const SIDE_LED_SHAPE = makeRoundedRectShape(0.045, 0.02, 0.016);

const SIDE_RIM_EXTRUDE: THREE.ExtrudeGeometryOptions = {
  depth: 0.00001,
  bevelEnabled: false,
};
const SIDE_COLOR_EXTRUDE: THREE.ExtrudeGeometryOptions = {
  depth: 0.0004,
  bevelEnabled: false,
};
const SIDE_BUTTON_EXTRUDE: THREE.ExtrudeGeometryOptions = {
  depth: 0.01,
  bevelEnabled: false,
};
const SIDE_LED_EXTRUDE: THREE.ExtrudeGeometryOptions = {
  depth: 0.004,
  bevelEnabled: false,
};

function SidePowerCluster() {
  const y = wedgeBoardY(SIDE_SWITCH_Z) * 0.5;
  const sideFaceRot: [number, number, number] = [0, -Math.PI / 2, 0];
  const switchColor = "#2EBE79";

  return (
    <group>
      {/* Side switch dark rim (rounded rectangle) */}
      <mesh
        position={[SIDE_X, y, SIDE_SWITCH_Z]}
        rotation={sideFaceRot}
        renderOrder={5}
      >
        <extrudeGeometry args={[SIDE_RIM_SHAPE, SIDE_RIM_EXTRUDE]} />
        <meshStandardMaterial color="#a7a7a7" roughness={0.82} metalness={0} />
      </mesh>
      {/* Green/red backing shown above rim, but smaller so rim stays visible */}
      <mesh
        position={[SIDE_X - 0.0015, y, SIDE_SWITCH_Z]}
        rotation={sideFaceRot}
        renderOrder={6}
      >
        <extrudeGeometry args={[SIDE_COLOR_SHAPE, SIDE_COLOR_EXTRUDE]} />
        <meshStandardMaterial
          color={switchColor}
          roughness={0.45}
          metalness={0.04}
          emissive={switchColor}
          emissiveIntensity={0.14}
          polygonOffset
          polygonOffsetFactor={-2}
          polygonOffsetUnits={-2}
        />
      </mesh>

      {/* White slider button (rounded rectangle) */}
      <mesh
        position={[SIDE_X - 0.007, y, SIDE_SWITCH_Z - 0.014]}
        rotation={sideFaceRot}
        renderOrder={7}
      >
        <extrudeGeometry args={[SIDE_BUTTON_SHAPE, SIDE_BUTTON_EXTRUDE]} />
        <meshStandardMaterial
          color="#F3F4F4"
          roughness={0.28}
          metalness={0.02}
          side={THREE.DoubleSide}
          polygonOffset
          polygonOffsetFactor={-1}
          polygonOffsetUnits={-1}
        />
      </mesh>

      {/* Tiny side LED (rounded rectangle) */}
      <mesh
        position={[SIDE_X + 0.0006, y, SIDE_LED_Z - 0.2]}
        rotation={sideFaceRot}
      >
        <extrudeGeometry args={[SIDE_LED_SHAPE, SIDE_LED_EXTRUDE]} />
        <meshStandardMaterial
          color="#838383"
          roughness={0.35}
          metalness={0.08}
          emissive="#0E0F11"
          emissiveIntensity={0.08}
        />
      </mesh>
    </group>
  );
}

// ── Full keyboard ──────────────────────────────────────────────────────────────
export function Keyboard3D() {
  const boardRef = useRef<THREE.Mesh | null>(null);

  const {
    fnKeys,
    row0Keys,
    row1Keys,
    row2Keys,
    row3Keys,
    row4Keys,
    arrows,
    btKeys,
  } = useMemo(() => {
    const fnKeys = computeRowPositions(firstRowKeys, FN_ROW_Z, FN_KEY_D);
    const row0Keys = computeRowPositions(numberRowKeys, ROW_Z[0], KEY_D);
    const row1Keys = computeRowPositions(qwertyRowKeys, ROW_Z[1], KEY_D);
    const row2Keys = computeRowPositions(asdfRowKeys, ROW_Z[2], KEY_D);
    const row3Keys = computeRowPositions(zxcvRowKeys, ROW_Z[3], KEY_D);

    const bottomAll = [
      ...lastRowKeys,
      { id: "_arrow_cluster", title: "" } as (typeof lastRowKeys)[0],
    ];
    const row4Layout = computeRowPositions(bottomAll, ROW_Z[4], KEY_D);
    const arrowSlot = row4Layout[row4Layout.length - 1]!;
    const row4Keys = row4Layout.slice(0, -1);
    const arrows = arrowPositions(
      arrowSlot.x,
      arrowSlot.w,
      arrowSlot.z,
      arrowSlot.d,
    );
    const btKeys = fnKeys.slice(1, 4);
    return {
      fnKeys,
      row0Keys,
      row1Keys,
      row2Keys,
      row3Keys,
      bottomAll,
      row4Layout,
      row4Keys,
      arrows,
      btKeys,
    };
  }, []);

  return (
    <group>
      <WedgeBoard ref={boardRef as React.RefObject<THREE.Mesh>} />
      <LogoLayer />

      <group>
        <BackPerimeterBorder />
        <BatteryPanel />
        {FEET_POS.map(([x, z], idx) => (
          <RubberFoot key={idx} x={x} z={z} />
        ))}
      </group>
      <SidePowerCluster />

      {fnKeys.map(({ key, x, z, w, d }) => (
        <Key3D
          key={key.id}
          k={key}
          x={x}
          z={z}
          w={w}
          d={d}
          isCircular={false}
          isFn
          occludeRef={boardRef as React.RefObject<THREE.Mesh>}
        />
      ))}
      {row0Keys.map(({ key, x, z, w, d, isCircular }) => (
        <Key3D
          key={key.id}
          k={key}
          x={x}
          z={z}
          w={w}
          d={d}
          isCircular={isCircular}
          occludeRef={boardRef as React.RefObject<THREE.Mesh>}
        />
      ))}
      {row1Keys.map(({ key, x, z, w, d, isCircular }) => (
        <Key3D
          key={key.id}
          k={key}
          x={x}
          z={z}
          w={w}
          d={d}
          isCircular={isCircular}
          occludeRef={boardRef as React.RefObject<THREE.Mesh>}
        />
      ))}
      {row2Keys.map(({ key, x, z, w, d, isCircular }) => (
        <Key3D
          key={key.id}
          k={key}
          x={x}
          z={z}
          w={w}
          d={d}
          isCircular={isCircular}
          occludeRef={boardRef as React.RefObject<THREE.Mesh>}
        />
      ))}
      {row3Keys.map(({ key, x, z, w, d, isCircular }) => (
        <Key3D
          key={key.id}
          k={key}
          x={x}
          z={z}
          w={w}
          d={d}
          isCircular={isCircular}
          occludeRef={boardRef as React.RefObject<THREE.Mesh>}
        />
      ))}
      {row4Keys.map(({ key, x, z, w, d, isCircular }) => (
        <Key3D
          key={key.id}
          k={key}
          x={x}
          z={z}
          w={w}
          d={d}
          isCircular={isCircular}
          occludeRef={boardRef as React.RefObject<THREE.Mesh>}
        />
      ))}
      {arrows.map((a, i) => (
        <Key3D
          key={a.char}
          k={arrowKeys[i] as Keys}
          x={a.x}
          z={a.z}
          w={a.w}
          d={a.d}
          isCircular={false}
          occludeRef={boardRef as React.RefObject<THREE.Mesh>}
        />
      ))}
      {btKeys.map(({ x, z }, i) => (
        <BtLight key={i} x={x} z={z} colorIdx={i} />
      ))}
    </group>
  );
}
