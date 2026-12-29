'use client';

import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, useTexture } from '@react-three/drei';
import { useReducedMotion } from 'motion/react';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { getPlanetById, type PlanetData, type PlanetId } from '@/data/planets';
import { SceneCanvas } from '../canvas/SceneCanvas';
import { EarthModel } from './EarthModel';
import { SaturnRings } from './SaturnRings';
import { Starfield } from './Starfield';
import {
  ATMOSPHERE_FRAGMENT_SHADER,
  ATMOSPHERE_VERTEX_SHADER,
} from './shaders/earthShaders';

const EXHIBITION_SUN: [number, number, number] = [7.5, 2.8, 5.5];

interface TexturedPlanetProps {
  planet: PlanetData;
  reducedMotion: boolean;
  segments: number;
}

function TexturedPlanet({
  planet,
  reducedMotion,
  segments,
}: TexturedPlanetProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const gl = useThree((state) => state.gl);
  const surfaceMap = useTexture(planet.texturePath);

  useEffect(() => {
    surfaceMap.colorSpace = THREE.SRGBColorSpace;
    surfaceMap.anisotropy = Math.min(gl.capabilities.getMaxAnisotropy(), 8);
    surfaceMap.needsUpdate = true;
  }, [surfaceMap, gl]);

  const sunVec = useMemo(
    () => new THREE.Vector3(...EXHIBITION_SUN).normalize(),
    [],
  );

  const atmosphereMaterial = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: {
          uColor: { value: new THREE.Color(planet.atmosphereColor) },
          uSunDirection: { value: sunVec },
          uIntensity: { value: planet.atmosphereIntensity },
        },
        vertexShader: ATMOSPHERE_VERTEX_SHADER,
        fragmentShader: ATMOSPHERE_FRAGMENT_SHADER,
        side: THREE.BackSide,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    [planet.atmosphereColor, planet.atmosphereIntensity, sunVec],
  );

  useEffect(() => {
    return () => {
      atmosphereMaterial.dispose();
    };
  }, [atmosphereMaterial]);

  useFrame((_, delta) => {
    if (reducedMotion || !meshRef.current) return;
    meshRef.current.rotation.y += delta * planet.rotationSpeed;
  });

  const tiltRad = THREE.MathUtils.degToRad(planet.axialTiltDeg);

  return (
    <group rotation={[0, 0, -tiltRad]}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[planet.visualScale, segments, segments]} />
        <meshStandardMaterial
          map={surfaceMap}
          roughness={planet.id === 'mars' ? 0.92 : 0.78}
          metalness={0.02}
        />
      </mesh>

      {/* Atmospheric Rim Scattering */}
      <mesh material={atmosphereMaterial}>
        <sphereGeometry args={[planet.visualScale * 1.125, segments, segments]} />
      </mesh>

      {/* Saturn Radial Ring System */}
      {planet.hasRings ? (
        <SaturnRings planetRadius={planet.visualScale} />
      ) : null}
    </group>
  );
}

interface ExhibitionRigProps {
  planetId: PlanetId;
  resetSignal: number;
}

function ExhibitionRig({ planetId, resetSignal }: ExhibitionRigProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const planet = getPlanetById(planetId);
  const planetGroupRef = useRef<THREE.Group>(null);
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const { camera, viewport } = useThree();

  const isCompact = viewport.width < 5.0;
  const desiredDistance = useMemo(
    () => (isCompact ? planet.cameraDistance * 1.18 : planet.cameraDistance),
    [isCompact, planet.cameraDistance],
  );

  // Reusable vector to avoid per-frame allocations in useFrame
  const desiredCamPos = useMemo(() => new THREE.Vector3(), []);
  const isTransitioningRef = useRef(true);

  // Trigger smooth scale-in + camera framing whenever selected planet or resetSignal changes
  useEffect(() => {
    isTransitioningRef.current = true;
    if (planetGroupRef.current && !prefersReducedMotion) {
      planetGroupRef.current.scale.setScalar(0.91);
    }
  }, [planetId, resetSignal, prefersReducedMotion]);

  useFrame((_, delta) => {
    // Smooth scale-in transition for the active planet
    if (planetGroupRef.current) {
      const s = THREE.MathUtils.damp(
        planetGroupRef.current.scale.x,
        1,
        6.5,
        delta,
      );
      planetGroupRef.current.scale.setScalar(s);
    }

    // Smooth camera recentering when switching planets or pressing Reset View
    if (isTransitioningRef.current) {
      const elevation = planet.hasRings ? 1.55 : 0.42;
      desiredCamPos.set(0, elevation, desiredDistance);

      if (prefersReducedMotion) {
        camera.position.copy(desiredCamPos);
        if (controlsRef.current) {
          controlsRef.current.target.set(0, 0, 0);
          controlsRef.current.update();
        }
        isTransitioningRef.current = false;
      } else {
        camera.position.x = THREE.MathUtils.damp(
          camera.position.x,
          desiredCamPos.x,
          4.2,
          delta,
        );
        camera.position.y = THREE.MathUtils.damp(
          camera.position.y,
          desiredCamPos.y,
          4.2,
          delta,
        );
        camera.position.z = THREE.MathUtils.damp(
          camera.position.z,
          desiredCamPos.z,
          4.2,
          delta,
        );
        if (controlsRef.current) {
          controlsRef.current.target.set(0, 0, 0);
          controlsRef.current.update();
        }
        if (camera.position.distanceTo(desiredCamPos) < 0.03) {
          isTransitioningRef.current = false;
        }
      }
    }
  });

  return (
    <>
      <color attach="background" args={['#030509']} />

      <ambientLight intensity={0.18} color="#9BB6E0" />
      <directionalLight position={EXHIBITION_SUN} intensity={2.9} color="#FFF8EC" />
      <directionalLight position={[-6.5, -2, -5.5]} intensity={0.42} color="#588BFF" />

      <Starfield count={2400} radius={90} reducedMotion={prefersReducedMotion} />

      <group ref={planetGroupRef}>
        {planet.id === 'earth' ? (
          <EarthModel
            radius={planet.visualScale}
            sunDirection={EXHIBITION_SUN}
            rotationSpeed={planet.rotationSpeed}
            reducedMotion={prefersReducedMotion}
            segments={isCompact ? 48 : 64}
            axialTiltDeg={planet.axialTiltDeg}
          />
        ) : (
          <TexturedPlanet
            key={planet.id}
            planet={planet}
            reducedMotion={prefersReducedMotion}
            segments={isCompact ? 48 : 64}
          />
        )}
      </group>

      <OrbitControls
        ref={controlsRef}
        makeDefault
        enablePan={false}
        enableDamping
        dampingFactor={0.07}
        rotateSpeed={0.55}
        zoomSpeed={0.65}
        minDistance={planet.visualScale * 2.15}
        maxDistance={planet.cameraDistance * 1.65}
        onStart={() => {
          // Immediately yield camera control when user drags or zooms
          isTransitioningRef.current = false;
        }}
      />
    </>
  );
}

interface PlanetsExhibitionSceneProps {
  planetId: PlanetId;
  resetSignal: number;
}

export default function PlanetsExhibitionScene({
  planetId,
  resetSignal,
}: PlanetsExhibitionSceneProps) {
  const planet = getPlanetById(planetId);

  return (
    <SceneCanvas
      cameraPosition={[0, 0.42, 5.4]}
      fov={38}
      accentColor={planet.accentColor}
      ariaLabel={`Interactive 3D view of ${planet.name}`}
      className="h-full w-full"
    >
      <ExhibitionRig planetId={planetId} resetSignal={resetSignal} />
    </SceneCanvas>
  );
}
