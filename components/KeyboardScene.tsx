"use client";

import { Canvas } from "@react-three/fiber";
import { Tilt } from "./Tilt";

export default function KeyboardScene() {
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: "#d1d5dc",
        userSelect: "none",
      }}
    >
      <Canvas
        // dpr={[1, 1]}
        camera={{ position: [0, 10, 0], fov: 70 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={1} />
        <directionalLight position={[-2, 7, 5]} intensity={0.6} />
        <directionalLight position={[5, 3, -1]} intensity={0.6} color="#fff" />

        <Tilt />
      </Canvas>
    </div>
  );
}
