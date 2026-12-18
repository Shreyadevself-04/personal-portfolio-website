"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { MeshTransmissionMaterial } from "@react-three/drei";
import * as THREE from "three";
import { motionRefs } from "@/lib/motion-state";

const REV_SECONDS = 28;
const BASE_DISPERSION = 0.18;

type Props = { x: number; onBurst: () => void; reducedMotion: boolean; tier: number; degraded: boolean };

export function OpticalGem({ x, onBurst, reducedMotion, tier, degraded }: Props) {
  const group = useRef<THREE.Group>(null);
  const halo = useRef<THREE.Mesh>(null);
  const speed = useRef(1);
  const hover = useRef(false);
  const [hovered, setHovered] = useState(false);

  // 8-sided brilliant profile, flat-shaded so facets catch light
  const geometry = useMemo(() => {
    const profile = [
      [0, -1.3],
      [0.95, 0],
      [1.0, 0.1],
      [0.62, 0.55],
      [0, 0.55],
    ].map(([r, y]) => new THREE.Vector2(r, y));
    const g = new THREE.LatheGeometry(profile, 8).toNonIndexed();
    g.computeVertexNormals();
    return g;
  }, []);

  useEffect(
    () => () => {
      document.body.style.cursor = "";
    },
    [],
  );

  useFrame(({ clock }, dt) => {
    if (reducedMotion || !group.current) return;
    const t = clock.elapsedTime;
    speed.current = THREE.MathUtils.damp(speed.current, hover.current ? 2 : 1, 4, dt); // 28s -> 14s per revolution on hover
    group.current.rotation.y += dt * ((Math.PI * 2) / REV_SECONDS) * speed.current;
    group.current.position.y = Math.sin(t * 0.7) * 0.1;
    if (halo.current) {
      halo.current.rotation.x = 1.2 + Math.sin(t * 0.3) * 0.21; // +-12deg counter-tilt
      halo.current.rotation.z = Math.cos(t * 0.25) * 0.21;
    }
  });

  const onOver = () => {
    hover.current = true;
    setHovered(true);
    document.body.style.cursor = "pointer";
  };
  const onOut = () => {
    hover.current = false;
    setHovered(false);
    document.body.style.cursor = "";
  };
  const onClick = () => {
    onBurst();
    const target = document.getElementById("work");
    if (!target) return;
    if (motionRefs.lenis) motionRefs.lenis.scrollTo(target, { offset: -72 });
    else target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
  };

  const high = tier >= 3 && !degraded;

  return (
    <group position={[x, 0, 0]}>
      <group ref={group}>
        <mesh geometry={geometry} onPointerOver={onOver} onPointerOut={onOut} onClick={onClick}>
          <MeshTransmissionMaterial
            transmission={1}
            thickness={1.8}
            roughness={0.04}
            ior={1.65}
            chromaticAberration={hovered ? BASE_DISPERSION * 1.2 : BASE_DISPERSION}
            backside={high}
            samples={degraded ? 2 : high ? 8 : 4}
            resolution={degraded ? 256 : high ? 1024 : 512}
          />
        </mesh>
      </group>

      <mesh rotation={[Math.PI / 2.3, 0, 0]}>
        <torusGeometry args={[1.6, 0.035, 12, 96]} />
        <meshPhysicalMaterial color="#C9C9D1" metalness={0.92} roughness={0.22} clearcoat={0.3} />
      </mesh>
      <mesh ref={halo} rotation={[1.2, 0, 0]}>
        <torusGeometry args={[1.95, 0.01, 8, 128]} />
        <meshBasicMaterial color="#B8A9FF" transparent opacity={0.6} />
      </mesh>
    </group>
  );
}
