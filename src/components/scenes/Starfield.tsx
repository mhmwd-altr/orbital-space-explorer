'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import {
  STARFIELD_FRAGMENT_SHADER,
  STARFIELD_VERTEX_SHADER,
} from './shaders/earthShaders';

interface StarfieldProps {
  count?: number;
  radius?: number;
  reducedMotion?: boolean;
}

/** Deterministic PRNG so star positions remain consistent without SSR/client mismatches */
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function Starfield({
  count = 2600,
  radius = 85,
  reducedMotion = false,
}: StarfieldProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const dpr = useThree((state) => state.viewport.dpr);

  const { geometry, material } = useMemo(() => {
    const rand = mulberry32(4082026);
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    // Realistic stellar spectral palette (O/B blue-white, A white, G warm cream, faint violet-blue)
    const palette = [
      new THREE.Color('#DCEEFF'),
      new THREE.Color('#FFFFFF'),
      new THREE.Color('#9ED8FF'),
      new THREE.Color('#FFF2D6'),
      new THREE.Color('#B8B2FF'),
    ];

    for (let i = 0; i < count; i++) {
      const u = rand();
      const v = rand();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = radius * (0.45 + rand() * 0.55);

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      const c = palette[Math.floor(rand() * palette.length)];
      const brightness = 0.45 + Math.pow(rand(), 2.2) * 0.55;
      colors[i * 3] = c.r * brightness;
      colors[i * 3 + 1] = c.g * brightness;
      colors[i * 3 + 2] = c.b * brightness;

      sizes[i] = 0.65 + Math.pow(rand(), 3.2) * 2.4;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));

    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uPixelRatio: { value: 1 },
      },
      vertexShader: STARFIELD_VERTEX_SHADER,
      fragmentShader: STARFIELD_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    return { geometry: geo, material: mat };
  }, [count, radius]);

  useEffect(() => {
    material.uniforms.uPixelRatio.value = Math.min(dpr, 2);
  }, [dpr, material]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((_, delta) => {
    if (reducedMotion || !pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.008;
    pointsRef.current.rotation.x += delta * 0.002;
  });

  return <points ref={pointsRef} geometry={geometry} material={material} frustumCulled={false} />;
}
