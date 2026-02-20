import React, { useEffect, useRef, useState } from 'react';

export const HeroScene = () => {
  const containerRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
        const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
        setMousePos({ x, y });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div 
      ref={containerRef}
      className="hero-scene"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        zIndex: 0,
        perspective: '1500px',
        perspectiveOrigin: '50% 50%',
      }}
    >
      {/* Ambient Glow Effects */}
      <div 
        className="glow-orb glow-purple"
        style={{
          position: 'absolute',
          top: '20%',
          left: '20%',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(112, 0, 255, 0.25), transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(40px)',
          animation: 'pulse 4s ease-in-out infinite',
          transform: `translate(${mousePos.x * 30}px, ${mousePos.y * 30}px)`,
          transition: 'transform 0.3s ease-out',
        }}
      />
      <div 
        className="glow-orb glow-green"
        style={{
          position: 'absolute',
          bottom: '20%',
          right: '20%',
          width: '350px',
          height: '350px',
          background: 'radial-gradient(circle, rgba(0, 255, 148, 0.2), transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(40px)',
          animation: 'pulse 5s ease-in-out infinite 1s',
          transform: `translate(${mousePos.x * -20}px, ${mousePos.y * -20}px)`,
          transition: 'transform 0.3s ease-out',
        }}
      />

      {/* 3D Floating Shapes Container */}
      <div 
        className="shapes-container"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: `translate(-50%, -50%) rotateX(${mousePos.y * 10}deg) rotateY(${mousePos.x * 10}deg)`,
          transformStyle: 'preserve-3d',
          transition: 'transform 0.1s ease-out',
          width: '100%',
          height: '100%',
        }}
      >
        {/* Main Icosahedron - simulated with CSS */}
        <div 
          className="shape icosahedron"
          style={{
            position: 'absolute',
            top: '30%',
            left: '25%',
            width: '150px',
            height: '150px',
            transformStyle: 'preserve-3d',
            animation: 'rotate3d-1 12s linear infinite, float 6s ease-in-out infinite',
            transform: `translateZ(100px) translate(${mousePos.x * 50}px, ${mousePos.y * 50}px)`,
          }}
        >
          <div style={{
            width: '100%',
            height: '100%',
            background: 'linear-gradient(135deg, rgba(112, 0, 255, 0.4), rgba(112, 0, 255, 0.1))',
            borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(112, 0, 255, 0.3)',
            boxShadow: '0 0 40px rgba(112, 0, 255, 0.4), inset 0 0 40px rgba(112, 0, 255, 0.1)',
          }} />
        </div>

        {/* Torus Ring */}
        <div 
          className="shape torus"
          style={{
            position: 'absolute',
            top: '40%',
            right: '20%',
            width: '180px',
            height: '180px',
            transformStyle: 'preserve-3d',
            animation: 'rotate3d-2 15s linear infinite, float 7s ease-in-out infinite 0.5s',
            transform: `translateZ(-50px) translate(${mousePos.x * -40}px, ${mousePos.y * -40}px)`,
          }}
        >
          <div style={{
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            background: 'transparent',
            border: '35px solid rgba(0, 255, 148, 0.15)',
            boxShadow: '0 0 50px rgba(0, 255, 148, 0.3), inset 0 0 50px rgba(0, 255, 148, 0.1)',
            backdropFilter: 'blur(5px)',
          }} />
        </div>

        {/* Torus Knot (simulated with complex shapes) */}
        <div 
          className="shape torusknot"
          style={{
            position: 'absolute',
            top: '15%',
            right: '35%',
            width: '120px',
            height: '120px',
            transformStyle: 'preserve-3d',
            animation: 'rotate3d-3 20s linear infinite, float 8s ease-in-out infinite 1s',
            transform: `translateZ(50px) translate(${mousePos.x * 30}px, ${mousePos.y * 30}px)`,
          }}
        >
          <div style={{
            width: '100%',
            height: '100%',
            background: 'linear-gradient(45deg, rgba(112, 0, 255, 0.3), rgba(0, 255, 148, 0.2))',
            borderRadius: '30% 70% 50% 50% / 50% 50% 70% 30%',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            boxShadow: '0 0 30px rgba(112, 0, 255, 0.3)',
          }} />
        </div>

        {/* Small floating cubes */}
        {[
          { top: '60%', left: '15%', size: 40, color: '#7000FF', delay: 0, zOffset: 80 },
          { top: '20%', left: '60%', size: 30, color: '#00FF94', delay: 0.5, zOffset: -30 },
          { top: '70%', left: '70%', size: 45, color: '#7000FF', delay: 1, zOffset: 60 },
          { top: '50%', left: '80%', size: 25, color: '#00FF94', delay: 1.5, zOffset: -60 },
          { top: '80%', left: '40%', size: 35, color: '#7000FF', delay: 2, zOffset: 40 },
          { top: '25%', left: '10%', size: 28, color: '#00FF94', delay: 2.5, zOffset: -20 },
        ].map((cube, i) => (
          <div 
            key={i}
            className="shape cube"
            style={{
              position: 'absolute',
              top: cube.top,
              left: cube.left,
              width: cube.size,
              height: cube.size,
              transformStyle: 'preserve-3d',
              animation: `rotate3d-1 ${8 + i * 2}s linear infinite, float ${5 + i}s ease-in-out infinite ${cube.delay}s`,
              transform: `translateZ(${cube.zOffset}px) translate(${mousePos.x * (20 + i * 5)}px, ${mousePos.y * (20 + i * 5)}px)`,
            }}
          >
            <div style={{
              width: '100%',
              height: '100%',
              background: `linear-gradient(135deg, ${cube.color}40, ${cube.color}10)`,
              borderRadius: '20%',
              backdropFilter: 'blur(5px)',
              border: `1px solid ${cube.color}30`,
              boxShadow: `0 0 20px ${cube.color}30`,
            }} />
          </div>
        ))}

        {/* Glow rings */}
        <div 
          className="glow-ring"
          style={{
            position: 'absolute',
            top: '28%',
            left: '23%',
            width: '200px',
            height: '200px',
            border: '2px solid rgba(112, 0, 255, 0.3)',
            borderRadius: '50%',
            animation: 'pulse-ring 3s ease-in-out infinite',
            transform: `translateZ(90px) translate(${mousePos.x * 45}px, ${mousePos.y * 45}px)`,
          }}
        />
        <div 
          className="glow-ring"
          style={{
            position: 'absolute',
            top: '38%',
            right: '18%',
            width: '220px',
            height: '220px',
            border: '2px solid rgba(0, 255, 148, 0.25)',
            borderRadius: '50%',
            animation: 'pulse-ring 4s ease-in-out infinite 0.5s',
            transform: `translateZ(-60px) translate(${mousePos.x * -35}px, ${mousePos.y * -35}px)`,
          }}
        />
      </div>

      {/* Particles */}
      <div className="particles">
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 4 + 2}px`,
              height: `${Math.random() * 4 + 2}px`,
              background: i % 2 === 0 ? '#7000FF' : '#00FF94',
              borderRadius: '50%',
              opacity: Math.random() * 0.5 + 0.3,
              animation: `twinkle ${Math.random() * 3 + 2}s ease-in-out infinite ${Math.random() * 2}s`,
              boxShadow: i % 2 === 0 
                ? '0 0 10px rgba(112, 0, 255, 0.8)' 
                : '0 0 10px rgba(0, 255, 148, 0.8)',
            }}
          />
        ))}
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes rotate3d-1 {
          0% { transform: rotateX(0deg) rotateY(0deg) rotateZ(0deg); }
          100% { transform: rotateX(360deg) rotateY(360deg) rotateZ(0deg); }
        }
        @keyframes rotate3d-2 {
          0% { transform: rotateX(0deg) rotateY(0deg) rotateZ(0deg); }
          100% { transform: rotateX(0deg) rotateY(360deg) rotateZ(360deg); }
        }
        @keyframes rotate3d-3 {
          0% { transform: rotateX(0deg) rotateY(0deg) rotateZ(0deg); }
          100% { transform: rotateX(360deg) rotateY(0deg) rotateZ(360deg); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.1); }
        }
        @keyframes pulse-ring {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.1); }
        }
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.5); }
        }
      `}</style>
    </div>
  );
};

export default HeroScene;
