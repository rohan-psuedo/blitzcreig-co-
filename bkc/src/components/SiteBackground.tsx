'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';

// Dynamically import Particles to avoid SSR issues with WebGL
const Particles = dynamic(() => import('./Particles'), { ssr: false });

export function SiteBackground() {
  const [visible, setVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Detect mobile after mount (client-only)
    setIsMobile(window.innerWidth < 768);

    const handleHeroComplete = () => {
      setVisible(true);
    };

    window.addEventListener('heroComplete', handleHeroComplete);

    return () => {
      window.removeEventListener('heroComplete', handleHeroComplete);
    };
  }, []);

  const particleCount = isMobile ? 90 : 180;
  const particleBaseSize = isMobile ? 60 : 80;

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
        opacity: visible ? 1 : 0,
        transition: 'opacity 1.2s ease-in',
        willChange: 'opacity',
      }}
    >
      {visible && (
        <Particles
          particleColors={['#ffffff', '#a8b8d8', '#c8d8f0']}
          particleCount={particleCount}
          particleSpread={12}
          speed={0.06}
          particleBaseSize={particleBaseSize}
          moveParticlesOnHover={true}
          particleHoverFactor={0.6}
          alphaParticles={true}
          sizeRandomness={1.2}
          cameraDistance={22}
          disableRotation={false}
          pixelRatio={typeof window !== 'undefined' ? window.devicePixelRatio : 1}
        />
      )}
    </div>
  );
}
