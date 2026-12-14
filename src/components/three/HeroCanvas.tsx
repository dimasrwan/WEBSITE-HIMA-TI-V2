"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { HeroSculpture } from "./HeroSculpture";

export default function HeroCanvas() {
  return (
    <div className="relative h-full w-full" aria-hidden="true">
      <Canvas
        dpr={[1.5, 2.5]}
        camera={{ position: [0, 0, 5.4], fov: 36, near: 1, far: 16 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
        }}
      >
        {/* Clean studio lighting — soft hemisphere fill + crisp key & rim highlights */}
        <hemisphereLight args={["#FFF9F0", "#1E1A16", 0.75]} />
        <ambientLight intensity={0.45} color="#FFFBF5" />
        {/* Soft key light */}
        <directionalLight
          position={[4, 5, 6]}
          intensity={1.65}
          color="#FFF8EE"
        />
        {/* Subtle neutral fill light */}
        <directionalLight
          position={[-5, -1, 5]}
          intensity={0.7}
          color="#F0F4FA"
        />
        {/* Controlled rim light for crisp edge definition */}
        <directionalLight
          position={[-2, 4, -5]}
          intensity={1.0}
          color="#F6AB39"
        />

        <Suspense fallback={null}>
          <HeroSculpture />
        </Suspense>
      </Canvas>
    </div>
  );
}
