import React, { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame, useThree, extend } from '@react-three/fiber';
import * as THREE from 'three';

// Custom Glass Material
function GlassIcosahedron({ position, color, scale = 1 }) {
  const meshRef = useRef();
  const { pointer } = useThree();
  const initialPos = useRef(position);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
      meshRef.current.position.x = initialPos.current[0] + pointer.x * 0.8;
      meshRef.current.position.y = initialPos.current[1] + pointer.y * 0.8 + Math.sin(state.clock.elapsedTime) * 0.5;
    }
  });

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      <icosahedronGeometry args={[1.5, 1]} />
      <meshPhysicalMaterial
        color={color}
        transparent
        opacity={0.8}
        roughness={0.05}
        metalness={0.9}
        clearcoat={1}
        clearcoatRoughness={0.1}
        envMapIntensity={1}
      />
    </mesh>
  );
}

function GlassTorus({ position, color }) {
  const meshRef = useRef();
  const { pointer } = useThree();
  const initialPos = useRef(position);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.15;
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.25;
      meshRef.current.position.x = initialPos.current[0] + pointer.x * 0.6;
      meshRef.current.position.y = initialPos.current[1] + pointer.y * 0.6 + Math.cos(state.clock.elapsedTime * 0.8) * 0.5;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <torusGeometry args={[1, 0.4, 32, 64]} />
      <meshPhysicalMaterial
        color={color}
        transparent
        opacity={0.85}
        roughness={0.05}
        metalness={0.95}
        clearcoat={1}
        clearcoatRoughness={0.05}
      />
    </mesh>
  );
}

function GlassTorusKnot({ position, color }) {
  const meshRef = useRef();
  const { pointer } = useThree();
  const initialPos = useRef(position);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.1;
      meshRef.current.position.x = initialPos.current[0] + pointer.x * 0.4;
      meshRef.current.position.y = initialPos.current[1] + pointer.y * 0.4 + Math.sin(state.clock.elapsedTime * 0.5) * 0.3;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <torusKnotGeometry args={[0.8, 0.25, 100, 16]} />
      <meshPhysicalMaterial
        color={color}
        transparent
        opacity={0.8}
        roughness={0.1}
        metalness={0.85}
        clearcoat={1}
        clearcoatRoughness={0.1}
      />
    </mesh>
  );
}

function FloatingBox({ position, color, size = 0.5 }) {
  const meshRef = useRef();
  const initialPos = useRef(position);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.3;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.4;
      meshRef.current.position.y = initialPos.current[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.5;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <boxGeometry args={[size, size, size]} />
      <meshPhysicalMaterial
        color={color}
        transparent
        opacity={0.6}
        roughness={0.1}
        metalness={0.9}
      />
    </mesh>
  );
}

function Particles({ count = 100 }) {
  const mesh = useRef();
  
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      temp.push({
        position: [
          (Math.random() - 0.5) * 25,
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 15
        ],
        scale: Math.random() * 0.04 + 0.01
      });
    }
    return temp;
  }, [count]);

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y = state.clock.elapsedTime * 0.02;
      mesh.current.rotation.x = state.clock.elapsedTime * 0.01;
    }
  });

  return (
    <group ref={mesh}>
      {particles.map((particle, i) => (
        <mesh key={i} position={particle.position}>
          <sphereGeometry args={[particle.scale, 8, 8]} />
          <meshBasicMaterial color={i % 2 === 0 ? "#7000FF" : "#00FF94"} transparent opacity={0.7} />
        </mesh>
      ))}
    </group>
  );
}

function GlowRing({ position, color, radius = 2 }) {
  const meshRef = useRef();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.PI / 2;
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.1;
      const pulse = Math.sin(state.clock.elapsedTime * 2) * 0.1 + 1;
      meshRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <ringGeometry args={[radius - 0.05, radius, 64]} />
      <meshBasicMaterial color={color} transparent opacity={0.3} side={THREE.DoubleSide} />
    </mesh>
  );
}

function Scene() {
  return (
    <>
      <color attach="background" args={['#050505']} />
      <fog attach="fog" args={['#050505', 8, 30]} />
      
      {/* Lighting */}
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 10, 10]} intensity={2} color="#7000FF" />
      <pointLight position={[-10, -10, -10]} intensity={1.5} color="#00FF94" />
      <pointLight position={[0, 5, 5]} intensity={1} color="#ffffff" />
      <spotLight
        position={[5, 10, 7]}
        angle={0.4}
        penumbra={1}
        intensity={2}
        color="#7000FF"
        castShadow
      />
      <spotLight
        position={[-5, -10, -7]}
        angle={0.4}
        penumbra={1}
        intensity={1}
        color="#00FF94"
      />
      
      {/* Main 3D Objects */}
      <GlassIcosahedron position={[-3.5, 0.5, 0]} color="#7000FF" scale={1.2} />
      <GlassTorus position={[3.5, -0.5, -2]} color="#00FF94" />
      <GlassTorusKnot position={[0, 2.5, -4]} color="#7000FF" />
      
      {/* Smaller floating elements */}
      <FloatingBox position={[-5, 2, -3]} color="#7000FF" size={0.4} />
      <FloatingBox position={[5, -2, -2]} color="#00FF94" size={0.3} />
      <FloatingBox position={[-2, -3, -5]} color="#7000FF" size={0.5} />
      <FloatingBox position={[2, 3, -6]} color="#00FF94" size={0.35} />
      
      {/* Glow rings */}
      <GlowRing position={[-3.5, 0.5, 0]} color="#7000FF" radius={2.5} />
      <GlowRing position={[3.5, -0.5, -2]} color="#00FF94" radius={2} />
      
      {/* Particles */}
      <Particles count={120} />
    </>
  );
}

function LoadingFallback() {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshBasicMaterial color="#7000FF" wireframe />
    </mesh>
  );
}

export const HeroScene = () => {
  return (
    <div 
      className="canvas-container" 
      style={{ 
        position: 'absolute', 
        top: 0, 
        left: 0, 
        width: '100%', 
        height: '100%', 
        zIndex: 0 
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 10], fov: 50 }}
        dpr={[1, 2]}
        gl={{ 
          antialias: true, 
          alpha: true,
          powerPreference: "high-performance"
        }}
      >
        <Suspense fallback={<LoadingFallback />}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default HeroScene;
