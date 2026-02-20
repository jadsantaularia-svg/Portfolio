import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Environment, Sphere, Box, Torus, MeshDistortMaterial, GradientTexture } from '@react-three/drei';
import * as THREE from 'three';

function GlassIcosahedron({ position, color, scale = 1 }) {
  const meshRef = useRef();
  const { pointer } = useThree();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
      meshRef.current.position.x = position[0] + pointer.x * 0.8;
      meshRef.current.position.y = position[1] + pointer.y * 0.8 + Math.sin(state.clock.elapsedTime) * 0.3;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1.5}>
      <mesh ref={meshRef} position={position} scale={scale}>
        <icosahedronGeometry args={[1.5, 1]} />
        <MeshDistortMaterial
          color={color}
          transparent
          opacity={0.85}
          roughness={0.1}
          metalness={0.8}
          distort={0.3}
          speed={2}
        />
      </mesh>
    </Float>
  );
}

function GlassTorus({ position, color }) {
  const meshRef = useRef();
  const { pointer } = useThree();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.15;
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.25;
      meshRef.current.position.x = position[0] + pointer.x * 0.6;
      meshRef.current.position.y = position[1] + pointer.y * 0.6 + Math.cos(state.clock.elapsedTime * 0.8) * 0.4;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.8} floatIntensity={1.2}>
      <mesh ref={meshRef} position={position}>
        <torusGeometry args={[1, 0.4, 32, 64]} />
        <MeshDistortMaterial
          color={color}
          transparent
          opacity={0.9}
          roughness={0.05}
          metalness={0.9}
          distort={0.2}
          speed={3}
        />
      </mesh>
    </Float>
  );
}

function GlassTorusKnot({ position, color }) {
  const meshRef = useRef();
  const { pointer } = useThree();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.1;
      meshRef.current.position.x = position[0] + pointer.x * 0.4;
      meshRef.current.position.y = position[1] + pointer.y * 0.4;
    }
  });

  return (
    <Float speed={1} rotationIntensity={0.6} floatIntensity={0.8}>
      <mesh ref={meshRef} position={position}>
        <torusKnotGeometry args={[0.8, 0.25, 128, 32]} />
        <MeshDistortMaterial
          color={color}
          transparent
          opacity={0.85}
          roughness={0.1}
          metalness={0.85}
          distort={0.15}
          speed={2.5}
        />
      </mesh>
    </Float>
  );
}

function Particles() {
  const count = 150;
  const mesh = useRef();
  
  const [positions, sizes] = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
      sizes[i] = Math.random() * 0.05 + 0.01;
    }
    
    return [positions, sizes];
  }, []);

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y = state.clock.elapsedTime * 0.02;
    }
  });

  return (
    <group ref={mesh}>
      {Array.from({ length: count }, (_, i) => (
        <Sphere
          key={i}
          args={[sizes[i], 8, 8]}
          position={[positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2]]}
        >
          <meshBasicMaterial color="#7000FF" transparent opacity={0.6} />
        </Sphere>
      ))}
    </group>
  );
}

function GlowingSphere({ position, color, scale = 0.5 }) {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      const pulse = Math.sin(state.clock.elapsedTime * 2) * 0.1 + 1;
      meshRef.current.scale.setScalar(scale * pulse);
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[1, 32, 32]} />
      <meshBasicMaterial color={color} transparent opacity={0.3} />
    </mesh>
  );
}

function Scene() {
  return (
    <>
      <color attach="background" args={['#050505']} />
      <fog attach="fog" args={['#050505', 5, 25]} />
      
      <ambientLight intensity={0.3} />
      <spotLight position={[10, 10, 10]} angle={0.3} penumbra={1} intensity={2} color="#7000FF" />
      <spotLight position={[-10, -10, -10]} angle={0.3} penumbra={1} intensity={1} color="#00FF94" />
      <pointLight position={[0, 0, 5]} intensity={1} color="#ffffff" />
      
      <GlassIcosahedron position={[-3, 1, 0]} color="#7000FF" />
      <GlassTorus position={[3, -0.5, -2]} color="#00FF94" />
      <GlassTorusKnot position={[0, 2, -3]} color="#7000FF" />
      
      {/* Glow spheres */}
      <GlowingSphere position={[-4, 2, -2]} color="#7000FF" scale={0.8} />
      <GlowingSphere position={[4, -1, -1]} color="#00FF94" scale={0.6} />
      <GlowingSphere position={[0, -2, -4]} color="#7000FF" scale={0.4} />
      
      <Particles />
      
      <Environment preset="night" />
    </>
  );
}

export const HeroScene = () => {
  return (
    <div className="canvas-container" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <Scene />
      </Canvas>
    </div>
  );
};

export default HeroScene;
