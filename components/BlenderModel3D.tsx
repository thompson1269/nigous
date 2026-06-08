'use client';

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Environment, useGLTF } from '@react-three/drei';
import { Suspense } from 'react';
import * as THREE from 'three';

function GLBModel() {
  const { scene } = useGLTF('/object_0.glb');
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.4;
  });
  return <primitive ref={ref} object={scene} />;
}

function Loader() {
  return (
    <mesh>
      <sphereGeometry args={[0.3, 16, 16]} />
      <meshStandardMaterial color="#f97316" wireframe />
    </mesh>
  );
}

export default function BlenderModel3D() {
  return (
    <section className="relative z-10 py-20 px-6">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-10">

        {/* LEFT: text */}
        <div className="flex-1">
          <p className="text-orange-500 text-sm font-semibold tracking-widest uppercase mb-4">3D View</p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">
            Engineered down<br />to every detail.
          </h2>
          <p className="text-gray-600 text-base leading-relaxed mb-6">
            Six precision-cut stainless steel blades, a copper-core motor, and a magnetic safety switch — all packed into a 380ml bottle you can take anywhere.
          </p>
          <ul className="space-y-3">
            {[
              '6 stainless steel blades',
              'Magnetic auto-shutoff',
              '2000mAh cordless battery',
              'BPA-free, waterproof body',
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-gray-700 text-sm">
                <span className="w-2 h-2 rounded-full bg-orange-400 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
          <p className="text-gray-400 text-xs mt-6">Drag to rotate · Scroll to zoom</p>
        </div>

        {/* RIGHT: 3D model */}
        <div className="flex-1 h-[500px] w-full">
          <Canvas camera={{ position: [0, 0.5, 1.8], fov: 60 }} gl={{ alpha: true }} style={{ background: 'transparent' }}>
            <ambientLight intensity={1} />
            <directionalLight position={[5, 5, 5]} intensity={1.5} />
            <directionalLight position={[-5, -3, -5]} intensity={0.5} />
            <Suspense fallback={<Loader />}>
              <Environment preset="studio" />
              <GLBModel />
            </Suspense>
            <OrbitControls enableZoom autoRotate={false} />
          </Canvas>
        </div>

      </div>
    </section>
  );
}
