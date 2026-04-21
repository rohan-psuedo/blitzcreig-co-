'use client';

import React, { useEffect, useRef } from 'react';

const FALLBACK_LEN = 5000;

export const BlitzkreigReveal = () => {
  const svgRef = useRef<SVGSVGElement>(null);

  // ── Initialise stroke-dasharray / dashoffset on mount ────────────────────
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const allLetters = svg.querySelectorAll<SVGElement>('.blitz-letter, .co-letter');
    allLetters.forEach((el) => {
      let len = FALLBACK_LEN;
      try {
        const geom = el as unknown as SVGGeometryElement;
        if (typeof geom.getTotalLength === 'function') {
          const measured = geom.getTotalLength();
          if (measured > 0) len = measured;
        }
      } catch (_) { /* keep fallback */ }
      el.style.strokeDasharray  = `${len}`;
      el.style.strokeDashoffset = `${len}`;
    });
  }, []);

  const blitzkreig = 'BLITZKREIG'.split('');
  const co         = 'CO.'.split('');

  return (
    <div className="blitz-reveal-wrapper fixed inset-0 z-10 w-full h-full pointer-events-none uppercase">
      <svg
        ref={svgRef}
        className="w-full h-full"
        style={{ overflow: 'visible' }}
      >
        <defs>
          <style>{`
            @import url('https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@900&display=swap');
          `}</style>
        </defs>

        <g className="blitz-text-group" style={{ opacity: 1, filter: 'drop-shadow(0 0 0px rgba(0,0,0,0))' }}>
          {/* ── BLITZKREIG — 18vw, stroke-only, Big Shoulders Display ── */}
          <text
            className="blitzkreig-text"
            x="50%"
            y="50%"
            textAnchor="middle"
            dominantBaseline="middle"
            fill="none"
            stroke="rgba(255,255,255,1)"
            strokeWidth="1.5"
            style={{
              fontSize: '18vw',
              fontFamily: "'Big Shoulders Display', sans-serif",
              fontWeight: 900,
              letterSpacing: '0.02em',
              paintOrder: 'stroke fill',
            }}
          >
            {blitzkreig.map((char, i) => (
              <tspan key={`b-${i}`} className="blitz-letter">
                {char}
              </tspan>
            ))}
          </text>

          {/* ── CO. subtitle ── */}
          <g className="co-subtitle">
            <text
              x="50%"
              y="66%"
              textAnchor="middle"
              dominantBaseline="middle"
              fill="none"
              stroke="rgba(255,255,255,0.95)"
              strokeWidth="1.2"
              style={{
                fontSize: '4.5vw',
                fontFamily: "'Big Shoulders Display', sans-serif",
                fontWeight: 900,
                letterSpacing: '0.55em',
              }}
            >
              {co.map((char, i) => (
                <tspan key={`c-${i}`} className="co-letter">
                  {char}
                </tspan>
              ))}
            </text>
          </g>
        </g>
      </svg>

      {/* ── Rule line ── */}
      <div
        className="rule-line absolute left-1/2 bottom-[28%] opacity-0"
        style={{
          width: '48px',
          height: '1px',
          background: 'rgba(255,255,255,0.6)',
          transform: 'translateX(-50%)',
        }}
      />

      {/* ── Scroll indicator dot ── */}
      <div
        className="scroll-dot absolute left-1/2 bottom-[14%] rounded-full opacity-0"
        style={{
          width: '6px',
          height: '6px',
          background: 'rgba(255,255,255,0.9)',
          transform: 'translateX(-50%)',
        }}
      />
    </div>
  );
};
