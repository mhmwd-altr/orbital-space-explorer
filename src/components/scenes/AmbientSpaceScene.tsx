'use client';

import { useReducedMotion } from 'motion/react';
import { SceneCanvas } from '../canvas/SceneCanvas';
import { Starfield } from './Starfield';

function AmbientStarsRig() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  return (
    <>
      <color attach="background" args={['#030509']} />
      <Starfield count={1800} radius={80} reducedMotion={prefersReducedMotion} />
    </>
  );
}

export default function AmbientSpaceScene() {
  return (
    <SceneCanvas
      cameraPosition={[0, 0, 8]}
      fov={45}
      accentColor="#8B6CFF"
      ariaLabel="Ambient deep-space starfield backdrop"
      className="h-full w-full"
    >
      <AmbientStarsRig />
    </SceneCanvas>
  );
}
