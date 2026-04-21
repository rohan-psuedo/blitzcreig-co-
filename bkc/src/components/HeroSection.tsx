'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { BlitzkreigReveal } from './BlitzkreigReveal';

// ─── Frame constants ──────────────────────────────────────────────────────────
const FIRST_FRAME  = 48;
const LAST_FRAME   = 189;
const TOTAL_FRAMES = LAST_FRAME - FIRST_FRAME + 1; // 142
const EAGER_COUNT  = 16;

function padded(n: number) {
  return n.toString().padStart(3, '0');
}

// ─── Component ────────────────────────────────────────────────────────────────
export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const canvasRef    = useRef<HTMLCanvasElement>(null);

  const [loadingProgress, setLoadingProgress] = useState(0);
  const [eagerReady, setEagerReady]           = useState(false);

  // Image cache [0 … TOTAL_FRAMES-1]
  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    new Array(TOTAL_FRAMES).fill(null)
  );

  // Render state
  const lastFrameRef = useRef(-1);
  const metricsRef   = useRef<{
    cw: number; ch: number;
    dw: number; dh: number;
    ox: number; oy: number;
  } | null>(null);

  // ── Canvas render (called directly from GSAP ticker — already RAF-synced) ─
  const renderFrame = (fi: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const isMobile = window.innerWidth < 768;
    let f = Math.round(fi);

    // Mobile loads every 2nd frame — snap to nearest loaded
    if (isMobile && !imagesRef.current[f]) {
      const lo = f > 0 ? f - 1 : 0;
      const hi = f < TOTAL_FRAMES - 1 ? f + 1 : TOTAL_FRAMES - 1;
      f = imagesRef.current[lo] ? lo : hi;
    }

    // Skip if same frame, valid metrics
    if (f === lastFrameRef.current && metricsRef.current) return;
    lastFrameRef.current = f;

    const img = imagesRef.current[f];
    if (!img || img.width === 0) return;

    // Recompute cover-fit metrics when canvas size changes
    const cw = canvas.width;
    const ch = canvas.height;
    const m  = metricsRef.current;
    if (!m || m.cw !== cw || m.ch !== ch) {
      const ir = img.width / img.height;
      const cr = cw / ch;
      let dw = cw, dh = ch, ox = 0, oy = 0;
      if (cr > ir) { dh = cw / ir; oy = (ch - dh) / 2; }
      else          { dw = ch * ir; ox = (cw - dw) / 2; }
      metricsRef.current = { cw, ch, dw, dh, ox, oy };
    }

    const { dw, dh, ox, oy } = metricsRef.current!;
    ctx.drawImage(img, ox, oy, dw, dh);
  };

  // ── Canvas resize ─────────────────────────────────────────────────────────
  const resizeCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width  = window.innerWidth  * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width  = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    metricsRef.current = null;
    lastFrameRef.current = -1;
  };

  // ── Progressive frame loading ─────────────────────────────────────────────
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const isMobile = window.innerWidth < 768;
    const step = isMobile ? 2 : 1;
    const indices: number[] = [];
    for (let i = 0; i < TOTAL_FRAMES; i += step) indices.push(i);
    const total = indices.length;

    let count = 0;
    let eagerDone = false;
    let cancelled = false;

    const loadFrame = (i: number): Promise<void> =>
      new Promise((resolve) => {
        const img = new Image();
        img.decoding = 'async';
        img.src = `/frames/ezgif-frame-${padded(FIRST_FRAME + i)}.jpg`;

        const done = () => {
          if (!cancelled) {
            imagesRef.current[i] = img;
            count++;
            setLoadingProgress((count / total) * 100);
            if (!eagerDone && count >= Math.min(EAGER_COUNT, total)) {
              eagerDone = true;
              setEagerReady(true);
            }
          }
          resolve();
        };

        if (img.complete) { done(); return; }
        img.onload = () => (img.decode ? img.decode().then(done).catch(done) : done());
        img.onerror = done;
      });

    const eager = indices.slice(0, EAGER_COUNT);
    const rest  = indices.slice(EAGER_COUNT);

    (async () => {
      for (const i of eager) {
        if (cancelled) return;
        await loadFrame(i);
      }
      if (!cancelled) await Promise.all(rest.map(loadFrame));
    })();

    return () => { cancelled = true; };
  }, []);

  // ── GSAP ScrollTrigger animation ──────────────────────────────────────────
  useEffect(() => {
    if (!eagerReady || !containerRef.current || !canvasRef.current) return;

    gsap.registerPlugin(ScrollTrigger);

    const canvas = canvasRef.current;
    canvas.style.willChange = 'contents';

    // Initial canvas setup + draw frame 0
    resizeCanvas();
    renderFrame(0);

    window.addEventListener('resize', () => {
      resizeCanvas();
      renderFrame(lastFrameRef.current === -1 ? 0 : lastFrameRef.current);
    });

    // ── Frame sequence scrub ──
    const frameObj = { frame: 0 };
    const frameTween = gsap.to(frameObj, {
      frame: TOTAL_FRAMES - 1,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1.2, // smoothing on the frame sequence
        onUpdate: () => renderFrame(frameObj.frame),
      },
    });

    // ── Text overlay timeline (scrub-driven by scroll) ──
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 2.0, // extra heavy lag (2 seconds catch-up) for cinematic feel
      },
    });

    // Total timeline duration defines how scroll is distributed

    // BLITZKREIG text appearance
    tl.fromTo('.blitzkreig-text',
      { scale: 1.6, opacity: 0 },
      { scale: 1.0, opacity: 1, duration: 40, ease: 'power1.out' },
      10 // start early
    );

    // Stroke-draw animation tied to scrub: stretched way out
    tl.to('.blitz-letter', {
      strokeDashoffset: 0,
      duration: 40,   // Draw spans a massive chunk of scroll distance
      stagger: 1.5,   // Long stagger between letters
      ease: 'power2.inOut',
    }, 15);

    // CO. subtitle appearance
    tl.fromTo('.co-subtitle',
      { scale: 1.6, opacity: 0 },
      { scale: 1.0, opacity: 1, duration: 30, ease: 'power1.out' },
      20
    );

    // CO. Stroke-draw animation
    tl.to('.co-letter', {
      strokeDashoffset: 0,
      duration: 25,
      stagger: 1.0,
      ease: 'power2.inOut',
    }, 28);

    // Glow filter activation after drawing
    tl.to('.blitz-text-group', {
      filter: 'drop-shadow(0 0 12px rgba(255,255,255,0.2))',
      duration: 10,
      ease: 'power1.inOut',
    }, 55);

    // Ghost fade sequence
    tl.to('.blitz-text-group', {
      opacity: 0.15,
      filter: 'drop-shadow(0 0 4px rgba(255,255,255,0.08))',
      duration: 20,
      ease: 'power1.out',
    }, 70);

    // Drift out into darkness
    tl.to('.blitzkreig-text', { opacity: 0, scale: 0.96, duration: 25, ease: 'power1.in' }, 85);
    tl.to('.co-subtitle', { opacity: 0, scale: 0.96, duration: 25, ease: 'power1.in' }, 85);

    // Rule line
    tl.fromTo('.rule-line', { opacity: 0 }, { opacity: 1, duration: 10, ease: 'none' }, 40);
    tl.to('.rule-line', { opacity: 0, duration: 10, ease: 'none' }, 80);

    // Scroll dot — visible at start, fades smoothly
    tl.to('.scroll-dot', { opacity: 1, duration: 0 }, 0);
    tl.to('.scroll-dot', { opacity: 0, duration: 8, ease: 'power1.inOut' }, 4);

    // Dispatch heroComplete when hero section scrolls out
    ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top top',
      end: 'bottom bottom',
      onLeave: () => window.dispatchEvent(new CustomEvent('heroComplete')),
    });

    return () => {
      frameTween.scrollTrigger?.kill();
      tl.scrollTrigger?.kill();
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, [eagerReady]);

  // ─────────────────────────────────────────────────────────────────────────
  return (
    <section
      ref={containerRef}
      className="relative w-full bg-[#05060f]"
      style={{ height: '600vh' }}
    >
      <div className="sticky top-0 w-full h-[100vh] overflow-hidden">
        {/* Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full z-0"
          style={{ display: eagerReady ? 'block' : 'none' }}
        />

        {/* Text reveal overlay */}
        {eagerReady && <BlitzkreigReveal />}

        {/* Loading bar */}
        {!eagerReady && (
          <div
            className="absolute bottom-0 left-0 h-[2px] z-50"
            style={{
              width: `${loadingProgress}%`,
              background: 'linear-gradient(90deg, #fff, #ffc832)',
              transition: 'width 120ms linear',
            }}
          >
            <span className="absolute bottom-3 right-0 text-white text-xs font-mono tabular-nums">
              {Math.round(loadingProgress)}%
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
