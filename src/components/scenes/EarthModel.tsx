'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import {
  ATMOSPHERE_FRAGMENT_SHADER,
  ATMOSPHERE_VERTEX_SHADER,
  EARTH_FRAGMENT_SHADER,
  EARTH_VERTEX_SHADER,
} from './shaders/earthShaders';

interface EarthModelProps {
  radius?: number;
  sunDirection?: [number, number, number];
  rotationSpeed?: number;
  reducedMotion?: boolean;
  segments?: number;
  axialTiltDeg?: number;
}

export function EarthModel({
  radius = 1.6,
  sunDirection = [7, 2.2, 5.2],
  rotationSpeed = 0.075,
  reducedMotion = false,
  segments = 64,
  axialTiltDeg = 23.44,
}: EarthModelProps) {
  const surfaceRef = useRef<THREE.Mesh>(null);
  const cloudsRef = useRef<THREE.Mesh>(null);
  const gl = useThree((state) => state.gl);

  const [dayMap, nightMap, cloudsMap] = useTexture([
    '/textures/2k_earth_daymap.jpg',
    '/textures/2k_earth_nightmap.jpg',
    '/textures/2k_earth_clouds.jpg',
  ]);

  // Configure texture color spaces & anisotropy per threejs-textures skill
  useEffect(() => {
    const maxAniso = Math.min(gl.capabilities.getMaxAnisotropy(), 8);
    dayMap.colorSpace = THREE.SRGBColorSpace;
    nightMap.colorSpace = THREE.SRGBColorSpace;
    cloudsMap.colorSpace = THREE.NoColorSpace; // used as alpha mask

    for (const tex of [dayMap, nightMap, cloudsMap]) {
      tex.anisotropy = maxAniso;
      tex.needsUpdate = true;
    }
  }, [dayMap, nightMap, cloudsMap, gl]);

  const sunVec = useMemo(
    () => new THREE.Vector3(...sunDirection).normalize(),
    [sunDirection],
  );

  const earthMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uDayMap: { value: dayMap },
          uNightMap: { value: nightMap },
          uSunDirection: { value: sunVec },
          uAtmosphereColor: { value: new THREE.Color('#3CC6FF') },
        },
        vertexShader: EARTH_VERTEX_SHADER,
        fragmentShader: EARTH_FRAGMENT_SHADER,
      }),
    [dayMap, nightMap, sunVec],
  );

  const atmosphereMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uColor: { value: new THREE.Color('#42BEFF') },
          uSunDirection: { value: sunVec },
          uIntensity: { value: 1.05 },
        },
        vertexShader: ATMOSPHERE_VERTEX_SHADER,
        fragmentShader: ATMOSPHERE_FRAGMENT_SHADER,
        side: THREE.BackSide,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    [sunVec],
  );

  useEffect(() => {
    return () => {
      earthMaterial.dispose();
      atmosphereMaterial.dispose();
    };
  }, [earthMaterial, atmosphereMaterial]);

  useFrame((_, delta) => {
    if (reducedMotion) return;
    if (surfaceRef.current) {
      surfaceRef.current.rotation.y += delta * rotationSpeed;
    }
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y += delta * (rotationSpeed * 1.24);
    }
  });

  const tiltRad = THREE.MathUtils.degToRad(axialTiltDeg);

  return (
    <group rotation={[0, 0, -tiltRad]}>
      {/* Earth Day/Night Surface */}
      <mesh ref={surfaceRef} material={earthMaterial} rotation={[0, -1.65, 0]}>
        <sphereGeometry args={[radius, segments, segments]} />
      </mesh>

      {/* Translucent Drifting Cloud Layer */}
      <mesh ref={cloudsRef} rotation={[0, -1.45, 0]}>
        <sphereGeometry args={[radius * 1.012, segments, segments]} />
        <meshStandardMaterial
          color="#FFFFFF"
          alphaMap={cloudsMap}
          transparent
          opacity={0.44}
          roughness={0.95}
          metalness={0}
          depthWrite={false}
        />
      </mesh>

      {/* Atmospheric Fresnel Halo (soft BackSide scattering) */}
      <mesh material={atmosphereMaterial}>
        <sphereGeometry args={[radius * 1.135, segments, segments]} />
      </mesh>
    </group>
  );
}
