'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from '@studio-freight/lenis';
import { Cloud, Building, Sun } from 'lucide-react'; // Using lucide-react as requested

export function ParallaxComponent() {
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const triggerElement = parallaxRef.current?.querySelector('[data-parallax-layers]');

    if (triggerElement) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerElement,
          start: "0% 0%",
          end: "100% 0%",
          scrub: 0
        }
      });

      const layers = [
        { layer: "1", yPercent: 70 },
        { layer: "2", yPercent: 55 },
        { layer: "3", yPercent: 40 },
        { layer: "4", yPercent: 10 }
      ];

      layers.forEach((layerObj, idx) => {
        tl.to(
          triggerElement.querySelectorAll(`[data-parallax-layer="${layerObj.layer}"]`),
          {
            yPercent: layerObj.yPercent,
            ease: "none"
          },
          idx === 0 ? undefined : "<"
        );
      });
    }

    const lenis = new Lenis();
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);

    return () => {
      ScrollTrigger.getAll().forEach(st => st.kill());
      if (triggerElement) gsap.killTweensOf(triggerElement);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative w-full overflow-hidden bg-black text-white" ref={parallaxRef}>
      <section className="relative w-full h-[150vh]">
        <div className="sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center">
          <div className="absolute inset-0 z-50 pointer-events-none bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
          
          <div data-parallax-layers className="relative w-full max-w-5xl aspect-video flex items-center justify-center">
            {/* Background Sky / Clouds */}
            <img 
              src="https://images.unsplash.com/photo-1534088568595-a066f410bcda?q=80&w=2000&auto=format&fit=crop" 
              loading="eager" 
              data-parallax-layer="1" 
              alt="Clouds background" 
              className="absolute inset-0 w-full h-full object-cover rounded-2xl will-change-transform" 
            />
            
            {/* Midground Building */}
            <img 
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop" 
              loading="eager" 
              data-parallax-layer="2" 
              alt="Building midground" 
              className="absolute inset-0 w-full h-full object-cover rounded-2xl mix-blend-screen opacity-80 will-change-transform" 
            />
            
            <div data-parallax-layer="3" className="relative z-10 text-center will-change-transform drop-shadow-2xl">
              <h2 className="text-7xl font-bold tracking-tighter uppercase font-sans flex items-center gap-4">
                <Cloud size={64} className="text-white/80" />
                The Transition
                <Building size={64} className="text-white/80" />
              </h2>
            </div>
            
            {/* Foreground elements */}
            <img 
              src="https://images.unsplash.com/photo-1541882012975-adfb7d1d2346?q=80&w=2000&auto=format&fit=crop" 
              loading="eager" 
              data-parallax-layer="4" 
              alt="Fog foreground" 
              className="absolute inset-0 w-full h-full object-cover rounded-2xl mix-blend-overlay opacity-60 will-change-transform" 
            />
          </div>
        </div>
      </section>
      
      <section className="relative z-10 w-full py-24 bg-black flex justify-center">
        <Sun size={120} className="text-white/20 animate-pulse" />
      </section>
    </div>
  );
}
