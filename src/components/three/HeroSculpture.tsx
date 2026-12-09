"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

const MODEL_PATH = "/models/hima-ti.glb?v=2";

export function HeroSculpture() {
  const { scene } = useGLTF(MODEL_PATH);
  const groupRef = useRef<THREE.Group>(null);
  const entranceProgress = useRef(0);
  const reducedMotion = useRef(false);

  useEffect(() => {
    reducedMotion.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
  }, []);

  // Clone scene once, stand upright from XZ plane to XY plane, center & normalize scale
  const { normalizedScene, baseScale } = useMemo(() => {
    const clone = scene.clone(true);

    // Resolve coplanar z-fighting between overlapping extruded SVG meshes using
    // microscopic translations on the exact overlapping planes (no scaling,
    // no material or color overrides — 100% original Blender PBR materials).
    // Note: GLTFLoader sanitizes Blender dots ("Curve.003" -> "Curve003").
    clone.traverse((obj) => {
      if (!(obj instanceof THREE.Mesh)) return;

      // Refine PBR roughness/metalness for a clean, satin-smooth studio finish
      // while preserving 100% of the original Blender base colors.
      const refineMat = (mat: THREE.Material) => {
        if (mat instanceof THREE.MeshStandardMaterial) {
          const m = mat.clone();
          m.roughness = 0.34;
          m.metalness = 0.08;
          m.needsUpdate = true;
          return m;
        }
        return mat;
      };
      obj.material = Array.isArray(obj.material)
        ? obj.material.map(refineMat)
        : refineMat(obj.material);

      // Curve003 (fold triangle, SVGMat.002): coplanar with Curve002 on:
      // - front plane Y=+0.02
      // - top seam Z=-0.20034
      // - right side wall X=+0.06548 (circled area)
      if (/^Curve\.?003$/i.test(obj.name)) {
        obj.position.x += 0.0004;
        obj.position.y += 0.0008;
        obj.position.z += 0.0004;
      }

      // Curve002 (I vertical bar, SVGMat.001): shares Z=-0.20034 seam wall with Curve
      if (/^Curve\.?002$/i.test(obj.name)) {
        obj.position.z += 0.0002;
      }

      // Curve001 (T vertical bar, SVGMat): overlaps Curve on Z=[-0.20189, -0.20034]
      if (/^Curve\.?001$/i.test(obj.name)) {
        obj.position.y -= 0.0008;
      }
    });

    // Stand upright: Blender SVG export lies flat on XZ (+Y is extrusion depth, -Z is top of logo)
    // Reduce extrusion depth by 35% (scale.y = 0.65) while preserving front width/height & z-fighting offsets
    const wrapper = new THREE.Group();
    clone.scale.y = 0.65;
    clone.rotation.x = Math.PI / 2;
    wrapper.add(clone);
    wrapper.updateMatrixWorld(true);

    const box = new THREE.Box3().setFromObject(wrapper);
    const center = new THREE.Vector3();
    const size = new THREE.Vector3();
    box.getCenter(center);
    box.getSize(size);

    // Offset clone so its bounding box is centered at (0, 0, 0)
    clone.position.sub(center);

    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const targetSize = 2.75;
    const scale = targetSize / maxDim;

    return { normalizedScene: wrapper, baseScale: scale };
  }, [scene]);

  useFrame((state, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const dt = Math.min(delta, 0.05);

    // Smooth entrance scale (0.88 -> 1.0)
    if (entranceProgress.current < 1) {
      entranceProgress.current = Math.min(1, entranceProgress.current + dt * 1.4);
      const eased = 1 - Math.pow(1 - entranceProgress.current, 3);
      const s = baseScale * (0.88 + 0.12 * eased);
      group.scale.setScalar(s);
    }

    if (reducedMotion.current) {
      group.rotation.set(0.04, -0.14, 0);
      group.position.set(0, 0, 0);
      return;
    }

    const t = state.clock.getElapsedTime();

    // Subtle idle oscillation + gentle pointer parallax (logo always remains recognizable)
    const targetRotY = -0.14 + Math.sin(t * 0.45) * 0.14 + state.pointer.x * 0.22;
    const targetRotX = 0.04 + Math.cos(t * 0.35) * 0.05 - state.pointer.y * 0.14;
    const targetPosY = Math.sin(t * 0.85) * 0.07;

    group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, targetRotY, dt * 2.5);
    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, targetRotX, dt * 2.5);
    group.position.y = THREE.MathUtils.lerp(group.position.y, targetPosY, dt * 2.5);
  });

  return (
    <group ref={groupRef} scale={baseScale * 0.88}>
      <primitive object={normalizedScene} />
    </group>
  );
}

useGLTF.preload(MODEL_PATH);
