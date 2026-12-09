"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

const MODEL_PATH = "/models/hima-ti.glb?v=2";

export interface Transition3DState {
  active: boolean;
  posX: number;
  posY: number;
  posZ: number;
  rotX: number;
  rotY: number;
  rotZ: number;
  scaleMult: number;
  camZ: number;
  lightX: number;
  lightIntensity: number;
}

function TakeoverModel({
  stateRef,
}: {
  stateRef: React.MutableRefObject<Transition3DState>;
}) {
  const { scene } = useGLTF(MODEL_PATH);
  const groupRef = useRef<THREE.Group>(null);
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const { camera } = useThree();

  const { normalizedScene, baseScale } = useMemo(() => {
    const clone = scene.clone(true);

    clone.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh)) return;
      if (obj.name === "Curve.003") obj.scale.y *= 1.03;
      if (obj.name === "Curve.001") obj.scale.y *= 0.992;
    });

    const wrapper = new THREE.Group();
    clone.rotation.x = Math.PI / 2;
    wrapper.add(clone);
    wrapper.updateMatrixWorld(true);

    const box = new THREE.Box3().setFromObject(wrapper);
    const center = new THREE.Vector3();
    const size = new THREE.Vector3();
    box.getCenter(center);
    box.getSize(size);
    clone.position.sub(center);

    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    return { normalizedScene: wrapper, baseScale: 2.8 / maxDim };
  }, [scene]);

  useFrame(() => {
    const s = stateRef.current;
    if (!s.active) return;

    if (groupRef.current) {
      groupRef.current.position.set(s.posX, s.posY, s.posZ);
      groupRef.current.rotation.set(s.rotX, s.rotY, s.rotZ);
      groupRef.current.scale.setScalar(baseScale * s.scaleMult);
    }

    camera.position.z = s.camZ;
    camera.updateProjectionMatrix();

    if (keyLightRef.current) {
      keyLightRef.current.position.x = s.lightX;
      keyLightRef.current.intensity = s.lightIntensity;
    }
  });

  return (
    <>
      <ambientLight intensity={0.55} color="#FFF8EE" />
      <directionalLight
        ref={keyLightRef}
        position={[-6, 4, 6]}
        intensity={1.6}
        color="#FFF5E6"
      />
      <directionalLight
        position={[5, -3, 4]}
        intensity={0.9}
        color="#F28E21"
      />
      <group ref={groupRef}>
        <primitive object={normalizedScene} />
      </group>
    </>
  );
}

export default function Transition3DStage({
  stateRef,
}: {
  stateRef: React.MutableRefObject<Transition3DState>;
}) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5.8], fov: 38, near: 0.2, far: 24 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.0,
      }}
    >
      <Suspense fallback={null}>
        <TakeoverModel stateRef={stateRef} />
      </Suspense>
    </Canvas>
  );
}

useGLTF.preload(MODEL_PATH);
