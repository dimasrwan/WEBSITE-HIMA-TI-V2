"use client";

import { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { HeroSculpture } from "./HeroSculpture";

export default function HeroCanvas() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return (
    <div className="relative h-full w-full" aria-hidden="true">
      <Canvas
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        camera={{ position: [0, 0, 5.4], fov: 36, near: 1, far: 16 }}
        gl={{
          antialias: !isMobile,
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
        {!isMobile && (
          <directionalLight
            position={[-2, 4, -5]}
            intensity={1.0}
            color="#F6AB39"
          />
        )}

        <Suspense fallback={null}>
          <HeroSculpture />
        </Suspense>
      </Canvas>
    </div>
  );
}
