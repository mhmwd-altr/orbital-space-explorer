'use client';

import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useReducedMotion } from 'motion/react';
import * as THREE from 'three';
import { SceneCanvas } from '../canvas/SceneCanvas';
import { EarthModel } from './EarthModel';
import { Starfield } from './Starfield';

const HERO_SUN: [number, number, number] = [6.8, 2.4, 5.2];

function HeroEarthRig() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const groupRef = useRef<THREE.Group>(null);
  const { viewport, pointer } = useThree();

  // Responsive framing: right-offset on wide screens, centered lower on narrow mobile screens
  const isCompact = viewport.width < 5.2;
  const targetX = isCompact ? 0.12 : Math.min(viewport.width * 0.2, 1.5);
  const targetY = isCompact ? -0.68 : -0.05;
  const targetScale = isCompact ? 0.72 : Math.min(viewport.width * 0.16, 1.15);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const parallaxX = prefersReducedMotion ? 0 : pointer.x * 0.16;
    const parallaxY = prefersReducedMotion ? 0 : pointer.y * 0.1;

    groupRef.current.position.x = THREE.MathUtils.damp(
      groupRef.current.position.x,
      targetX + parallaxX,
      3.2,
      delta,
    );
    groupRef.current.position.y = THREE.MathUtils.damp(
      groupRef.current.position.y,
      targetY + parallaxY,
      3.2,
      delta,
    );

    const nextScale = THREE.MathUtils.damp(
      groupRef.current.scale.x,
      targetScale,
      4.5,
      delta,
    );
    groupRef.current.scale.setScalar(nextScale);
  });

  return (
    <>
      <color attach="background" args={['#030509']} />

      {/* Primary Solar Key Light + Subtle Deep-Space Rim */}
      <ambientLight intensity={0.14} color="#8EB4E6" />
      <directionalLight position={HERO_SUN} intensity={2.8} color="#FFF8EC" />
      <directionalLight position={[-6, -2.5, -5]} intensity={0.45} color="#4F8CFF" />

      <Starfield count={3000} radius={95} reducedMotion={prefersReducedMotion} />

      <group ref={groupRef} position={[targetX, targetY, 0]} scale={targetScale}>
        <EarthModel
          radius={1.68}
          sunDirection={HERO_SUN}
          rotationSpeed={0.072}
          reducedMotion={prefersReducedMotion}
          segments={isCompact ? 48 : 64}
        />
      </group>

      <OrbitControls
        makeDefault
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.06}
        rotateSpeed={0.48}
        minPolarAngle={Math.PI * 0.25}
        maxPolarAngle={Math.PI * 0.75}
      />
    </>
  );
}

export default function HeroEarthScene() {
  return (
    <SceneCanvas
      cameraPosition={[0, 0.15, 5.8]}
      fov={39}
      accentColor="#38D9FF"
      ariaLabel="Interactive 3D Earth rotating in deep space"
      className="h-full w-full"
    >
      <HeroEarthRig />
    </SceneCanvas>
  );
}
