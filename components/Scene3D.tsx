'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Grid, Environment } from '@react-three/drei';
import * as THREE from 'three';
import { MotionValue } from 'framer-motion';

// Component to handle particles
function Particles() {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const pts = new Float32Array(300 * 3);
    for (let i = 0; i < 300; i++) {
      pts[i * 3] = (Math.random() - 0.5) * 20;
      pts[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pts[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return pts;
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.getElapsedTime() * 0.03;
      pointsRef.current.rotation.x = state.clock.getElapsedTime() * 0.01;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#F74E09"
        transparent
        opacity={0.4}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// Camera controller that reacts to both scroll progress and mouse pointer
interface CameraControllerProps {
  scrollProgress: MotionValue<number>;
}

function CameraController({ scrollProgress }: CameraControllerProps) {
  useFrame((state) => {
    const progress = scrollProgress.get();
    
    // Camera scroll mapping: Y moves from 0 to -6, Z rotation tilts slightly
    const targetY = THREE.MathUtils.lerp(0, -6, progress);
    const targetZRot = THREE.MathUtils.lerp(0, -0.3, progress);

    // Subtle pointer lag movement for depth
    const pointerX = state.pointer.x * 1.2;
    const pointerY = state.pointer.y * 0.8;

    // Apply values with smooth lerping
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, pointerX, 0.05);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY + pointerY, 0.05);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, 6.5, 0.05);

    state.camera.rotation.z = THREE.MathUtils.lerp(state.camera.rotation.z, targetZRot, 0.05);

    // Keep looking at target scroll region
    state.camera.lookAt(0, targetY - 0.5, -2);
  });

  return null;
}

interface Scene3DProps {
  scrollProgress: MotionValue<number>;
}

export default function Scene3D({ scrollProgress }: Scene3DProps) {
  return (
    <div className="w-full h-full">
      <Canvas
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.2,
          powerPreference: 'high-performance',
        }}
        dpr={[1, 2]}
        camera={{ position: [0, 0, 6.5], fov: 60 }}
      >
        <fog attach="fog" args={['#050505', 8, 30]} />

        {/* Ambient base lighting */}
        <ambientLight intensity={0.2} />

        {/* Electric Orange Spotlight Front-Right */}
        <spotLight
          position={[8, 6, 6]}
          angle={0.4}
          penumbra={1}
          intensity={80}
          color="#F74E09"
          castShadow
        />

        {/* Cool Blue Point Light Back-Left */}
        <pointLight
          position={[-6, 3, -6]}
          intensity={40}
          color="#0066ff"
        />

        {/* Floating Shapes */}
        {/* 1. Orange Icosahedron */}
        <Float speed={2} rotationIntensity={1.5} floatIntensity={1.5}>
          <mesh position={[-2.2, 0.8, -1]} castShadow>
            <icosahedronGeometry args={[1, 1]} />
            <MeshDistortMaterial
              color="#F74E09"
              distort={0.4}
              speed={2}
              roughness={0.2}
              metalness={0.8}
            />
          </mesh>
        </Float>

        {/* 2. Off-white Torus */}
        <Float speed={1.5} rotationIntensity={1.8} floatIntensity={1.2}>
          <mesh position={[2.4, 1.2, -1.5]} castShadow>
            <torusGeometry args={[0.7, 0.22, 16, 64]} />
            <MeshDistortMaterial
              color="#F8F5F0"
              distort={0.3}
              speed={1.5}
              roughness={0.2}
              metalness={0.8}
            />
          </mesh>
        </Float>

        {/* 3. Orange Octahedron (Positioned lower, visible during scroll) */}
        <Float speed={2.5} rotationIntensity={2} floatIntensity={1.5}>
          <mesh position={[0, -2.5, -2]} castShadow>
            <octahedronGeometry args={[0.9, 0]} />
            <MeshDistortMaterial
              color="#F74E09"
              distort={0.5}
              speed={2.5}
              roughness={0.2}
              metalness={0.8}
            />
          </mesh>
        </Float>

        {/* Ground Grid */}
        <Grid
          position={[0, -3, 0]}
          cellSize={1}
          cellThickness={1}
          cellColor="#1a1a1a"
          sectionSize={5}
          sectionThickness={1.5}
          sectionColor="#2a2a2a"
          fadeDistance={30}
          infiniteGrid
        />

        {/* Environment preset */}
        <Environment preset="night" background={false} />

        {/* Glowing Orange Particles */}
        <Particles />

        {/* Dynamic Camera Control */}
        <CameraController scrollProgress={scrollProgress} />
      </Canvas>
    </div>
  );
}
