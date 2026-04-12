"use client";

import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Keyboard3D } from "./Keyboard3D";

export default function KeyboardScene() {
  return (
    <div style={{ width: "100vw", height: "100vh", background: "#d1d5dc" }}>
      <Canvas
        dpr={[1, 1]}
        camera={{ position: [0, 7, 11], fov: 48, near: 0.1, far: 100 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={1} />
        <directionalLight position={[-2, 7, 5]} intensity={0.6} />
        <directionalLight position={[5, 3, -1]} intensity={0.6} color="#fff" />

        <Keyboard3D />

        <OrbitControls
          target={[0, 0.3, 0.4]}
          enablePan={false}
          minPolarAngle={0} // ~18°  (= π/10)
          maxPolarAngle={3.14} // ~85°  (= π/2.1)
          minDistance={10}
          maxDistance={18}
        />
      </Canvas>
    </div>
  );
}
