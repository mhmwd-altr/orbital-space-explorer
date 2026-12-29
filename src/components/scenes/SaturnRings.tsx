'use client';

import { useEffect, useMemo } from 'react';
import { useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';

interface SaturnRingsProps {
  planetRadius: number;
}

export function SaturnRings({ planetRadius }: SaturnRingsProps) {
  const gl = useThree((state) => state.gl);
  const ringTexture = useTexture('/textures/2k_saturn_ring_alpha.png');

  useEffect(() => {
    ringTexture.colorSpace = THREE.SRGBColorSpace;
    ringTexture.anisotropy = Math.min(gl.capabilities.getMaxAnisotropy(), 8);
    ringTexture.needsUpdate = true;
  }, [ringTexture, gl]);

  // Remap RingGeometry UVs radially (u = 0 at inner radius -> 1 at outer radius)
  // so 2k_saturn_ring_alpha.png maps concentrically across C, B, Cassini Division & A rings
  const ringGeometry = useMemo(() => {
    const innerRadius = planetRadius * 1.32;
    const outerRadius = planetRadius * 2.38;
    const geo = new THREE.RingGeometry(innerRadius, outerRadius, 128, 1);

    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    const v3 = new THREE.Vector3();

    for (let i = 0; i < pos.count; i++) {
      v3.fromBufferAttribute(pos, i);
      const r = v3.length();
      const u = THREE.MathUtils.clamp(
        (r - innerRadius) / (outerRadius - innerRadius),
        0,
        1,
      );
      uv.setXY(i, u, 0.5);
    }
    uv.needsUpdate = true;
    return geo;
  }, [planetRadius]);

  useEffect(() => {
    return () => {
      ringGeometry.dispose();
    };
  }, [ringGeometry]);

  return (
    <mesh geometry={ringGeometry} rotation={[-Math.PI / 2, 0, 0]}>
      <meshStandardMaterial
        map={ringTexture}
        transparent
        opacity={0.92}
        side={THREE.DoubleSide}
        roughness={0.78}
        metalness={0.05}
        depthWrite={false}
      />
    </mesh>
  );
}
