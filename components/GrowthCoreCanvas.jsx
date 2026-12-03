'use client';
import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import GrowthCore from './GrowthCore';

export default function GrowthCoreCanvas() {
  return (
    <div className="w-full h-full relative" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.2], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[4, 4, 4]} intensity={1.8} color="#e879f9" />
        <pointLight position={[-4, -3, 2]} intensity={1.4} color="#6366f1" />
        <Suspense fallback={null}>
          <GrowthCore />
        </Suspense>
        <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
      </Canvas>
    </div>
  );
}
