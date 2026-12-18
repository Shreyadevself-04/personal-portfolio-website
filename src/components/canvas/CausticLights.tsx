"use client";

import { useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { pointerState } from "@/lib/motion-state";
import type { Theme } from "@/providers/app-provider";

// three >= r155 uses physical light units, so spec intensities for point lights
// (Design.md §9) are scaled up. Tune this single constant by eye.
const POINT_SCALE = 25;

type Props = { theme: Theme; fx: RefObject<{ burst: number }>; reducedMotion: boolean };

export function CausticLights({ theme, fx, reducedMotion }: Props) {
  const rig = useRef<THREE.Group>(null);
  const hemi = useRef<THREE.HemisphereLight>(null);
  const left = useRef<THREE.PointLight>(null);
  const right = useRef<THREE.PointLight>(null);
  const cursor = useRef<THREE.PointLight>(null);
  const cobalt = useMemo(() => new THREE.Color("#1E40FF"), []);
  const vermilion = useMemo(() => new THREE.Color("#FF4D2D"), []);
  const dark = theme === "obsidian";

  useFrame((_, dt) => {
    const ease = (cur: number, target: number, lambda: number) =>
      reducedMotion ? target : THREE.MathUtils.damp(cur, target, lambda, dt);
    if (rig.current) rig.current.rotation.y = ease(rig.current.rotation.y, dark ? Math.PI : 0, 8); // ~450ms flip on theme toggle
    if (hemi.current) hemi.current.intensity = ease(hemi.current.intensity, dark ? 0.25 : 0.65, 6);

    // "Refract burst": rim lights swap hue then settle back
    const b = fx.current.burst;
    left.current?.color.copy(cobalt).lerp(vermilion, b);
    right.current?.color.copy(vermilion).lerp(cobalt, b);

    cursor.current?.position.set(pointerState.x * 3, pointerState.y * 2, 2);
  });

  return (
    <>
      <hemisphereLight ref={hemi} args={[dark ? "#18181F" : "#F7F5F0", dark ? "#18181F" : "#B8A9FF", 0.65]} />
      <group ref={rig}>
        <directionalLight position={[-4, 6, 5]} color="#FFFDF9" intensity={1.8} />
        <directionalLight position={[5, -2, 3]} color="#B8A9FF" intensity={0.45} />
        <pointLight ref={left} position={[-3.5, 1.5, -2]} color="#1E40FF" intensity={2.2 * POINT_SCALE} decay={2} />
        <pointLight ref={right} position={[3.5, -1, -2]} color="#FF4D2D" intensity={1.9 * POINT_SCALE} decay={2} />
      </group>
      <pointLight ref={cursor} color="#FFFFFF" intensity={0.8 * POINT_SCALE} distance={4} decay={2} />
    </>
  );
}
