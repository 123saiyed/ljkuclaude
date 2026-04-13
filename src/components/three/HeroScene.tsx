"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, MeshDistortMaterial, Float, Stars } from "@react-three/drei";
import * as THREE from "three";
import ParticleField from "./ParticleField";

function AnimatedSphere() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = clock.elapsedTime * 0.15;
      meshRef.current.rotation.y = clock.elapsedTime * 0.1;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.5}>
      <Sphere ref={meshRef} args={[2.5, 128, 128]} position={[0, 0, 0]}>
        <MeshDistortMaterial
          color="#1e40af"
          emissive="#3b82f6"
          emissiveIntensity={0.3}
          metalness={0.8}
          roughness={0.1}
          distort={0.4}
          speed={2}
          transparent
          opacity={0.85}
        />
      </Sphere>
    </Float>
  );
}

function RingSystem() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.elapsedTime * 0.08;
      groupRef.current.rotation.x = Math.sin(clock.elapsedTime * 0.05) * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      {[3.5, 4.5, 5.8].map((radius, i) => (
        <mesh
          key={i}
          rotation={[Math.PI / 2 + (i * Math.PI) / 12, 0, i * 0.5]}
        >
          <torusGeometry args={[radius, 0.02, 16, 200]} />
          <meshBasicMaterial
            color={i === 0 ? "#3b82f6" : i === 1 ? "#8b5cf6" : "#f59e0b"}
            transparent
            opacity={0.3 - i * 0.05}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 60 }}
        dpr={[1, 2]}
        performance={{ min: 0.5 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.3} />
          <pointLight position={[10, 10, 10]} intensity={1.5} color="#3b82f6" />
          <pointLight position={[-10, -10, -5]} intensity={0.8} color="#8b5cf6" />
          <spotLight position={[0, 20, 0]} intensity={0.5} color="#ffffff" />

          <Stars
            radius={80}
            depth={60}
            count={3000}
            factor={4}
            saturation={0.5}
            fade
            speed={0.5}
          />

          <ParticleField count={1500} color="#3b82f6" />

          <AnimatedSphere />
          <RingSystem />
        </Suspense>
      </Canvas>
    </div>
  );
}
