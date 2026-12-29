'use client';

import { Suspense, useCallback, useState, type ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import { PerformanceMonitor, Preload } from '@react-three/drei';
import { CosmicFallback, WebGLBoundary } from './WebGLBoundary';

interface SceneCanvasProps {
  children: ReactNode;
  cameraPosition?: [number, number, number];
  fov?: number;
  accentColor?: string;
  ariaLabel?: string;
  className?: string;
}

export function SceneCanvas({
  children,
  cameraPosition = [0, 0, 5.6],
  fov = 40,
  accentColor = '#38D9FF',
  ariaLabel = 'Interactive 3D space scene',
  className = 'h-full w-full',
}: SceneCanvasProps) {
  const [dpr, setDpr] = useState<[number, number] | number>([1, 2]);
  const [contextLost, setContextLost] = useState(false);

  const handleCreated = useCallback(
    ({ gl }: { gl: { domElement: HTMLCanvasElement } }) => {
      const dom = gl.domElement;
      const onLost = (e: Event) => {
        e.preventDefault();
        setContextLost(true);
      };
      const onRestored = () => {
        setContextLost(false);
      };
      dom.addEventListener('webglcontextlost', onLost, false);
      dom.addEventListener('webglcontextrestored', onRestored, false);
    },
    [],
  );

  if (contextLost) {
    return <CosmicFallback accentColor={accentColor} label={ariaLabel} />;
  }

  return (
    <WebGLBoundary accentColor={accentColor} label={ariaLabel}>
      <div className={className} role="region" aria-label={ariaLabel}>
        <Canvas
          dpr={dpr}
          camera={{ position: cameraPosition, fov, near: 0.1, far: 250 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
          onCreated={handleCreated}
        >
          <PerformanceMonitor
            onDecline={() => setDpr(1)}
            onIncline={() => setDpr([1, 2])}
            flipflops={3}
            onFallback={() => setDpr(1)}
          />
          <Suspense fallback={null}>
            {children}
            <Preload all />
          </Suspense>
        </Canvas>
      </div>
    </WebGLBoundary>
  );
}
