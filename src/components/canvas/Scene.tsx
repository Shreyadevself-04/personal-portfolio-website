"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, PerformanceMonitor } from "@react-three/drei";
import { Bloom, ChromaticAberration, EffectComposer, ToneMapping } from "@react-three/postprocessing";
import { BlendFunction, ToneMappingMode, type BloomEffect, type ChromaticAberrationEffect } from "postprocessing";
import * as THREE from "three";
import { CausticLights } from "@/components/canvas/CausticLights";
import { OpticalGem } from "@/components/canvas/OpticalGem";
import { pointerState, scrollState } from "@/lib/motion-state";
import type { Theme } from "@/providers/app-provider";

const WIDE_MIN = 1280;
const SHARD_COUNT = 14;
type Fx = RefObject<{ burst: number }>;

type SceneProps = {
  tier: number;
  theme: Theme;
  reducedMotion: boolean;
  frameloop: "always" | "never" | "demand";
  onReady: () => void;
  onLost: () => void;
};

/** Cursor orbit (+-7deg / +-4.5deg), 12s figure-eight drift, scroll dolly (+1.2z). */
function CameraRig({ reducedMotion, wide }: { reducedMotion: boolean; wide: boolean }) {
  const s = useRef({ yaw: 0, pitch: 0 });
  useFrame(({ camera, clock }, dt) => {
    const baseY = wide ? 0.2 : 0.6;
    const r = (wide ? 5.5 : 6.8) + scrollState.progress * 1.2;
    const orbit = !reducedMotion && wide;
    s.current.yaw = THREE.MathUtils.damp(
      s.current.yaw,
      orbit ? pointerState.x * THREE.MathUtils.degToRad(7) : 0,
      4,
      dt,
    );
    s.current.pitch = THREE.MathUtils.damp(
      s.current.pitch,
      orbit ? pointerState.y * THREE.MathUtils.degToRad(4.5) : 0,
      4,
      dt,
    );
    const a = reducedMotion ? 0 : (clock.elapsedTime * Math.PI * 2) / 12;
    camera.position.set(
      Math.sin(s.current.yaw) * r + Math.sin(a) * 0.15,
      baseY + Math.sin(s.current.pitch) * r + Math.sin(2 * a) * 0.075,
      Math.cos(s.current.yaw) * r,
    );
    camera.lookAt(0, 0, 0);
  });
  return null;
}

/** Instanced glass shards that drift away from the cursor (up to 0.35 units). */
function Shards({ x, reducedMotion }: { x: number; reducedMotion: boolean }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const viewport = useThree((st) => st.viewport);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const shards = useMemo(
    () =>
      Array.from({ length: SHARD_COUNT }, (_, i) => {
        const a = (i / SHARD_COUNT) * Math.PI * 2 + i * 0.7;
        const r = 1.8 + (i % 4) * 0.35;
        return {
          // horizontally compressed so shards stay clear of the headline columns
          base: new THREE.Vector3(Math.cos(a) * r * 0.55, Math.sin(a) * r * 0.8, ((i % 5) - 2) * 0.8),
          period: 5 + (i % 3) * 2, // 5s / 7s / 9s so they never bob in unison
          scale: 0.05 + (i % 3) * 0.03,
          offX: 0,
          offY: 0,
        };
      }),
    [],
  );

  useFrame(({ clock }, dt) => {
    const m = mesh.current;
    if (!m) return;
    const t = clock.elapsedTime;
    const mx = (pointerState.x * viewport.width) / 2 - x; // pointer in gem-local space
    const my = (pointerState.y * viewport.height) / 2;
    shards.forEach((d, i) => {
      const dx = d.base.x - mx;
      const dy = d.base.y - my;
      const dist = Math.hypot(dx, dy) || 1;
      const push = !reducedMotion && dist < 1 ? (1 - dist) * 0.35 : 0;
      d.offX = THREE.MathUtils.damp(d.offX, (dx / dist) * push, 4, dt);
      d.offY = THREE.MathUtils.damp(d.offY, (dy / dist) * push, 4, dt);
      const bob = reducedMotion ? 0 : Math.sin((t * Math.PI * 2) / d.period + i) * 0.12;
      dummy.position.set(d.base.x + d.offX, d.base.y + d.offY + bob, d.base.z);
      dummy.rotation.set(reducedMotion ? i : t * 0.2 * (i % 2 ? 1 : -1) + i, reducedMotion ? 0 : t * 0.3, 0);
      dummy.scale.setScalar(d.scale);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
  });

  return (
    <group position={[x, 0, 0]}>
      <instancedMesh ref={mesh} args={[undefined, undefined, SHARD_COUNT]} frustumCulled={false}>
        <octahedronGeometry args={[1, 0]} />
        <meshPhysicalMaterial color="#B8A9FF" roughness={0.15} metalness={0.1} transparent opacity={0.85} />
      </instancedMesh>
    </group>
  );
}

function Effects({ fx, tier }: { fx: Fx; tier: number }) {
  const bloom = useRef<BloomEffect>(null);
  const ca = useRef<ChromaticAberrationEffect>(null);
  const offset = useMemo(() => new THREE.Vector2(0, 0), []);

  useFrame(() => {
    const b = fx.current.burst;
    if (bloom.current) bloom.current.intensity = 0.32 + b * 0.9;
    ca.current?.offset.set(b * 0.0008, b * 0.0008); // only active during a gem-click burst
  });

  return (
    <EffectComposer multisampling={tier >= 3 ? 4 : 0}>
      <Bloom ref={bloom} luminanceThreshold={0.88} intensity={0.32} radius={0.55} mipmapBlur />
      <ChromaticAberration
        ref={ca}
        offset={offset}
        radialModulation={false}
        modulationOffset={0}
        blendFunction={BlendFunction.NORMAL}
      />
      <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
    </EffectComposer>
  );
}

function World({
  tier,
  theme,
  reducedMotion,
  degraded,
}: Pick<SceneProps, "tier" | "theme" | "reducedMotion"> & { degraded: boolean }) {
  const { size, viewport, invalidate } = useThree();
  const fx = useRef({ burst: 0 });
  const wide = size.width >= WIDE_MIN;
  const burst = useCallback(() => {
    fx.current.burst = 1;
  }, []);
  // centre of the right 5 of 12 columns on desktop; centred when stacked
  const gemX = wide ? viewport.width * 0.29 : 0;

  useFrame((_, dt) => {
    fx.current.burst = Math.max(0, fx.current.burst - dt / 1.2);
  });

  // In "demand" mode (reduced motion) the environment map may land after the first frame
  useEffect(() => {
    if (!reducedMotion) return;
    const ids = [150, 600].map((ms) => setTimeout(invalidate, ms));
    return () => ids.forEach(clearTimeout);
  }, [reducedMotion, theme, invalidate]);

  return (
    <>
      <CameraRig reducedMotion={reducedMotion} wide={wide} />
      <CausticLights theme={theme} fx={fx} reducedMotion={reducedMotion} />
      <Environment resolution={256} environmentIntensity={0.7}>
        <mesh scale={50}>
          <sphereGeometry args={[1, 16, 16]} />
          <meshBasicMaterial color="#EEF1FF" side={THREE.BackSide} />
        </mesh>
        <Lightformer form="rect" intensity={3} position={[0, 5, -6]} scale={[12, 1.2, 1]} />
        <Lightformer form="rect" intensity={2} position={[-6, 1, 2]} rotation-y={Math.PI / 2} scale={[8, 1, 1]} />
        <Lightformer form="rect" intensity={2} position={[6, 0, 2]} rotation-y={-Math.PI / 2} scale={[8, 1, 1]} />
      </Environment>
      <OpticalGem x={gemX} onBurst={burst} reducedMotion={reducedMotion} tier={tier} degraded={degraded} />
      <Shards x={gemX} reducedMotion={reducedMotion} />
      {!degraded && <Effects fx={fx} tier={tier} />}
    </>
  );
}

export default function Scene({ tier, theme, reducedMotion, frameloop, onReady, onLost }: SceneProps) {
  const [degraded, setDegraded] = useState(false);
  const wide = window.innerWidth >= WIDE_MIN;

  return (
    <Canvas
      frameloop={frameloop}
      dpr={[1, wide && tier >= 3 ? 2 : 1.5]}
      camera={{ fov: 35, position: [0, wide ? 0.2 : 0.6, wide ? 5.5 : 6.8], near: 0.1, far: 50 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      // canvas wrapper has pointer-events: none; listen on the body and raycast from client coords
      eventSource={document.body}
      eventPrefix="client"
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          onLost();
        });
        onReady();
      }}
    >
      <PerformanceMonitor onDecline={() => setDegraded(true)} />
      <World tier={tier} theme={theme} reducedMotion={reducedMotion} degraded={degraded} />
    </Canvas>
  );
}
