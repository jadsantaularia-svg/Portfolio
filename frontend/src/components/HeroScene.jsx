import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, MeshTransmissionMaterial, Environment, Icosahedron, Torus, TorusKnot, Sphere } from '@react-three/drei';
import * as THREE from 'three';

function GlassShape({ geometry, position, rotation, scale, color }) {
  const meshRef = useRef();
  const { mouse } = useThree();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.003;
      meshRef.current.rotation.y += 0.005;
      
      // Mouse parallax effect
      meshRef.current.position.x = position[0] + mouse.x * 0.5;
      meshRef.current.position.y = position[1] + mouse.y * 0.5;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={meshRef} position={position} rotation={rotation} scale={scale}>
        {geometry}
        <MeshTransmissionMaterial
          backside
          samples={4}
          thickness={0.5}
          chromaticAberration={0.5}
          anisotropy={0.5}
          distortion={0.5}
          distortionScale={0.5}
          temporalDistortion={0.1}
          iridescence={1}
          iridescenceIOR={1}
          iridescenceThicknessRange={[0, 1400]}
          color={color}
          transparent
          opacity={0.8}
        />
      </mesh>
    </Float>
  );
}

function FloatingIcosahedron({ position, color }) {
  const meshRef = useRef();
  const { mouse } = useThree();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
      meshRef.current.position.x = position[0] + mouse.x * 0.8;
      meshRef.current.position.y = position[1] + mouse.y * 0.8 + Math.sin(state.clock.elapsedTime) * 0.3;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1.5}>
      <Icosahedron ref={meshRef} args={[1.5, 1]} position={position}>
        <MeshTransmissionMaterial
          backside
          samples={8}
          thickness={0.4}
          chromaticAberration={0.6}
          anisotropy={0.3}
          distortion={0.4}
          distortionScale={0.4}
          temporalDistortion={0.1}
          iridescence={1}
          iridescenceIOR={1}
          iridescenceThicknessRange={[0, 1400]}
          color={color}
          transparent
          opacity={0.85}
        />
      </Icosahedron>
    </Float>
  );
}

function FloatingTorus({ position, color }) {
  const meshRef = useRef();
  const { mouse } = useThree();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.15;
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.25;
      meshRef.current.position.x = position[0] + mouse.x * 0.6;
      meshRef.current.position.y = position[1] + mouse.y * 0.6 + Math.cos(state.clock.elapsedTime * 0.8) * 0.4;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.8} floatIntensity={1.2}>
      <Torus ref={meshRef} args={[1, 0.4, 32, 64]} position={position}>
        <MeshTransmissionMaterial
          backside
          samples={8}
          thickness={0.3}
          chromaticAberration={0.8}
          anisotropy={0.4}
          distortion={0.3}
          distortionScale={0.3}
          temporalDistortion={0.05}
          iridescence={1}
          iridescenceIOR={1.2}
          iridescenceThicknessRange={[100, 1200]}
          color={color}
          transparent
          opacity={0.9}
        />
      </Torus>
    </Float>
  );
}

function FloatingTorusKnot({ position, color }) {
  const meshRef = useRef();
  const { mouse } = useThree();
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.1;
      meshRef.current.position.x = position[0] + mouse.x * 0.4;
      meshRef.current.position.y = position[1] + mouse.y * 0.4;
    }
  });

  return (
    <Float speed={1} rotationIntensity={0.6} floatIntensity={0.8}>
      <TorusKnot ref={meshRef} args={[0.8, 0.25, 128, 32]} position={position}>
        <MeshTransmissionMaterial
          backside
          samples={6}
          thickness={0.25}
          chromaticAberration={1}
          anisotropy={0.2}
          distortion={0.2}
          distortionScale={0.2}
          temporalDistortion={0.05}
          iridescence={1}
          iridescenceIOR={1.3}
          iridescenceThicknessRange={[200, 1000]}
          color={color}
          transparent
          opacity={0.85}
        />
      </TorusKnot>
    </Float>
  );
}

function Particles() {
  const count = 200;
  const mesh = useRef();
  
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      temp.push({
        position: [
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 10
        ],
        scale: Math.random() * 0.02 + 0.01
      });
    }
    return temp;
  }, []);

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y = state.clock.elapsedTime * 0.02;
    }
  });

  return (
    <group ref={mesh}>
      {particles.map((particle, i) => (
        <Sphere key={i} args={[particle.scale, 8, 8]} position={particle.position}>
          <meshBasicMaterial color="#7000FF" transparent opacity={0.6} />
        </Sphere>
      ))}
    </group>
  );
}

function Scene() {
  return (
    <>
      <color attach="background" args={['#050505']} />
      <fog attach="fog" args={['#050505', 5, 20]} />
      
      <ambientLight intensity={0.2} />
      <spotLight position={[10, 10, 10]} angle={0.3} penumbra={1} intensity={1} color="#7000FF" />
      <spotLight position={[-10, -10, -10]} angle={0.3} penumbra={1} intensity={0.5} color="#00FF94" />
      <pointLight position={[0, 0, 5]} intensity={0.5} color="#ffffff" />
      
      <FloatingIcosahedron position={[-3, 1, 0]} color="#7000FF" />
      <FloatingTorus position={[3, -0.5, -2]} color="#00FF94" />
      <FloatingTorusKnot position={[0, 2, -3]} color="#7000FF" />
      
      <Particles />
      
      <Environment preset="night" />
    </>
  );
}

export const HeroScene = () => {
  return (
    <div className="canvas-container">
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
