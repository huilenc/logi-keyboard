"use client";

import type { Keys } from "@/app/utils/keyboardKeys";
import { Html } from "@react-three/drei";
import { memo, useMemo } from "react";
import * as THREE from "three";
import { FnKeyLabel, MainKeyLabel } from "./KeyLabel";

// Wedge top in Keyboard3D: front-top 0.06, back-top 0.22, depth span 4.8 (-2.4 ..2.4 in Z).
// Must match Keyboard3D.tsx B_Z_FRONT / B_FRONT_H / B_RISE exactly
const Z_FRONT = 2.7;
const FRONT_H = 0.12;
const RISE = 0.13 / 5.35;

/** Board top Y at depth Z — keep in sync with WedgeBoard profile. */
export function wedgeBoardY(z: number) {
  return FRONT_H + (Z_FRONT - z) * RISE;
}

const EXTRUDE: THREE.ExtrudeGeometryOptions = {
  depth: 0.02,
  bevelEnabled: true,
  bevelThickness: 0.05,
  bevelSize: 0.005,
  bevelSegments: 10,
};

export const circleShape = (r: number) => {
  const s = new THREE.Shape();
  s.absarc(0, 0, r, 0, 6.283, false);
  return s;
};

export function stadiumShape(w: number, d: number) {
  const r = d / 2;
  const half = (w - d) / 2;
  const s = new THREE.Shape();
  s.moveTo(-half, -r);
  s.lineTo(half, -r);
  s.absarc(half, 0, r, -1.571, 1.571, false); // right cap
  s.lineTo(-half, r);
  s.absarc(-half, 0, r, 1.571, 4.712, false); // left cap
  return s;
}

interface KeyProps {
  k: Keys;
  x: number;
  z: number;
  w: number;
  d: number;
  isCircular: boolean;
  isFn?: boolean;
  occludeRef?: React.RefObject<THREE.Mesh>;
}

export const Key3D = memo(function Key3D({
  k,
  x,
  z,
  w,
  d,
  isCircular,
  isFn = false,
  occludeRef,
}: KeyProps) {
  const isDark = k.id === "f1" || k.id === "f2" || k.id === "f3";
  const color = isDark ? "#A4A4A4" : "#F9F9F9";

  const boardY = wedgeBoardY(z);
  // Tip: -Math.PI / 2 is 1.57, 1.55 gives it a tiny tilt forward which helps with light
  const keyRotX = -Math.PI / 2;

  const capSize = d - 0.09;
  const capW = isCircular ? capSize : w;
  const capD = isCircular ? capSize : d;

  const shape = useMemo(() => {
    return isCircular ? circleShape(capSize / 2) : stadiumShape(capW, capD);
  }, [isCircular, capSize, capW, capD]);

  const htmlRotation = useMemo(() => {
    return [keyRotX, 0, 0] as const;
  }, [keyRotX]);

  const htmlPosition = useMemo(() => {
    return [0, boardY + 0.071, 0.5] as const;
  }, [boardY]);

  const meshRotation = useMemo(() => {
    return [keyRotX, 0, 0] as const;
  }, [keyRotX]);

  const meshPosition = useMemo(() => {
    return [0, boardY, 0.5] as const;
  }, [boardY]);

  const groupPosition = useMemo(() => {
    return [x, 0, z] as const;
  }, [x, z]);

  const labelNode = useMemo(() => {
    return isFn ? <FnKeyLabel k={k} /> : <MainKeyLabel k={k} />;
  }, [isFn, k]);

  return (
    <group position={groupPosition}>
      <mesh rotation={meshRotation} position={meshPosition}>
        <extrudeGeometry args={[shape, EXTRUDE]} />
        <meshStandardMaterial color={color} roughness={0.3} metalness={0.1} />
      </mesh>

      <Html
        transform
        center
        occlude={occludeRef ? [occludeRef] : undefined}
        rotation={htmlRotation}
        position={htmlPosition}
        distanceFactor={8}
      >
        <div
          className="w-full flex justify-center items-center bg-transparent"
          style={{
            backfaceVisibility: "hidden",
          }}
        >
          {labelNode}
        </div>
      </Html>
    </group>
  );
});
