'use client';
import { useRef, useSyncExternalStore } from 'react';
import { useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Sphere, Float } from '@react-three/drei';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

function subscribeReducedMotion(callback) {
  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQuery.addEventListener('change', callback);
  return () => mediaQuery.removeEventListener('change', callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export default function GrowthCore() {
  const sphereRef = useRef(null);
  const isReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  useFrame((state) => {
    if (!sphereRef.current) return;
    const t = state.clock.getElapsedTime();
    if (isReducedMotion) {
      sphereRef.current.rotation.x = 0;
      sphereRef.current.rotation.y = 0;
    } else {
      sphereRef.current.rotation.x = t * 0.18;
      sphereRef.current.rotation.y = t * 0.25;
    }
  });

  return (
    <Float speed={isReducedMotion ? 0 : 1.8} rotationIntensity={isReducedMotion ? 0 : 0.8} floatIntensity={isReducedMotion ? 0 : 1.5}>
      <Sphere ref={sphereRef} args={[1, 100, 200]} scale={2.1}>
        <MeshDistortMaterial
          color="#818cf8"
          speed={isReducedMotion ? 0 : 2.5}
          distort={0.35}
          radius={1}
          metalness={0.35}
          roughness={0.25}
          emissive="#38bdf8"
          emissiveIntensity={isReducedMotion ? 0.15 : 0.3}
          transparent
          opacity={0.45}
        />
      </Sphere>
    </Float>
  );
}
