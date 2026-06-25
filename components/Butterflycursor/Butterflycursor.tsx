'use client';

import { useEffect, useRef } from 'react';

const TRAIL = 12;
const TRAIL_COLORS = [
  'radial-gradient(circle, #FFF8A0, #FFD700, transparent)',
  'radial-gradient(circle, #FFD700, #a855f7, transparent)',
  'radial-gradient(circle, #FFE44D, #6ec6f5, transparent)',
  'radial-gradient(circle, #FFD700, #FF6B00, transparent)',
];

export default function ButterflyyCursor() {
  const bfRef    = useRef<HTMLDivElement>(null);
  const trails   = useRef<HTMLDivElement[]>([]);
  const mouse    = useRef({ x: -400, y: -400 });
  const pos      = useRef(
    Array.from({ length: TRAIL }, () => ({ x: -400, y: -400 }))
  );

  useEffect(() => {
    const move = (e: MouseEvent) => {
      mouse.current.x = e.clientX;
      mouse.current.y = e.clientY;
    };

    // Listen on document — catches events on ALL elements including video, canvas etc.
    document.addEventListener('mousemove', move, { passive: true, capture: true });

    let raf: number;
    const tick = () => {
      const { x, y } = mouse.current;

      // Move butterfly directly
      if (bfRef.current) {
        bfRef.current.style.left = `${x - 24}px`;
        bfRef.current.style.top  = `${y - 30}px`;
      }

      // Lag-chain trail positions
      pos.current[0].x = x;
      pos.current[0].y = y;
      for (let i = 1; i < TRAIL; i++) {
        pos.current[i].x += (pos.current[i - 1].x - pos.current[i].x) * 0.4;
        pos.current[i].y += (pos.current[i - 1].y - pos.current[i].y) * 0.4;
      }

      trails.current.forEach((el, i) => {
        if (!el) return;
        const size = Math.max(2, 11 - i * 0.75);
        el.style.left    = `${pos.current[i].x - size / 2}px`;
        el.style.top     = `${pos.current[i].y - size / 2}px`;
        el.style.width   = `${size}px`;
        el.style.height  = `${size}px`;
        el.style.opacity = `${Math.max(0, 1 - i * 0.08)}`;
      });

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      document.removeEventListener('mousemove', move, { capture: true });
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      {/* Hide native cursor everywhere */}
      <style>{`html, html * { cursor: none !important; }`}</style>

      {/* ── Butterfly SVG ── */}
      <div
        ref={bfRef}
        style={{
          position: 'fixed',
          left: '-400px',
          top: '-400px',
          width: '48px',
          height: '58px',
          pointerEvents: 'none',
          zIndex: 2147483647, /* max z-index — above everything */
        }}
      >
        <svg
          width="48" height="58"
          viewBox="0 0 48 58"
          style={{
            overflow: 'visible',
            filter:
              'drop-shadow(0 0 6px #FFD700) drop-shadow(0 0 14px rgba(255,215,0,0.7)) drop-shadow(0 0 28px rgba(255,215,0,0.3))',
          }}
        >
          <defs>
            <radialGradient id="wUL" cx="65%" cy="35%" r="65%">
              <stop offset="0%"   stopColor="#FFFAAA" />
              <stop offset="40%"  stopColor="#FFD700" />
              <stop offset="80%"  stopColor="#FF9A00" />
              <stop offset="100%" stopColor="#FF6B00" stopOpacity="0.5" />
            </radialGradient>
            <radialGradient id="wUR" cx="35%" cy="35%" r="65%">
              <stop offset="0%"   stopColor="#FFFAAA" />
              <stop offset="40%"  stopColor="#FFD700" />
              <stop offset="80%"  stopColor="#a855f7" />
              <stop offset="100%" stopColor="#6ec6f5" stopOpacity="0.5" />
            </radialGradient>
            <radialGradient id="wLL" cx="65%" cy="45%" r="60%">
              <stop offset="0%"   stopColor="#FFD700" />
              <stop offset="100%" stopColor="#FF6B00" stopOpacity="0.4" />
            </radialGradient>
            <radialGradient id="wLR" cx="35%" cy="45%" r="60%">
              <stop offset="0%"   stopColor="#FFD700" />
              <stop offset="100%" stopColor="#a855f7" stopOpacity="0.45" />
            </radialGradient>
          </defs>

          {/* Left upper wing */}
          <ellipse cx="13" cy="20" rx="13" ry="20" fill="url(#wUL)" opacity="0.95"
            style={{ transformOrigin: '24px 30px', animation: 'bfWL 0.28s ease-in-out infinite alternate' }} />
          {/* Left lower wing */}
          <ellipse cx="12" cy="41" rx="9"  ry="12" fill="url(#wLL)" opacity="0.85"
            style={{ transformOrigin: '24px 30px', animation: 'bfWL 0.28s ease-in-out infinite alternate' }} />
          {/* Right upper wing */}
          <ellipse cx="35" cy="20" rx="13" ry="20" fill="url(#wUR)" opacity="0.95"
            style={{ transformOrigin: '24px 30px', animation: 'bfWR 0.28s ease-in-out infinite alternate' }} />
          {/* Right lower wing */}
          <ellipse cx="36" cy="41" rx="9"  ry="12" fill="url(#wLR)" opacity="0.85"
            style={{ transformOrigin: '24px 30px', animation: 'bfWR 0.28s ease-in-out infinite alternate' }} />

          {/* Body */}
          <ellipse cx="24" cy="29" rx="2.5" ry="13" fill="#FFE866"
            style={{ filter: 'drop-shadow(0 0 5px #FFD700)' }} />

          {/* Antennae */}
          <path d="M23 17 Q19 10 16 7" stroke="#FFD700" strokeWidth="1.3" strokeLinecap="round" fill="none" />
          <path d="M25 17 Q29 10 32 7" stroke="#FFD700" strokeWidth="1.3" strokeLinecap="round" fill="none" />
          <circle cx="16" cy="7"  r="2" fill="#FFE44D" />
          <circle cx="32" cy="7"  r="2" fill="#FFE44D" />
        </svg>

        {/* Wing keyframes injected inline — works even inside shadow DOM */}
        <style>{`
          @keyframes bfWL {
            0%   { transform: rotateY(0deg) rotateZ(-4deg); }
            100% { transform: rotateY(62deg) rotateZ(6deg); }
          }
          @keyframes bfWR {
            0%   { transform: rotateY(0deg) rotateZ(4deg); }
            100% { transform: rotateY(-62deg) rotateZ(-6deg); }
          }
        `}</style>
      </div>

      {/* ── Sparkle trail dots ── */}
      {Array.from({ length: TRAIL }).map((_, i) => (
        <div
          key={i}
          ref={(el) => { if (el) trails.current[i] = el; }}
          style={{
            position: 'fixed',
            left: '-400px',
            top: '-400px',
            borderRadius: '50%',
            background: TRAIL_COLORS[i % TRAIL_COLORS.length],
            boxShadow: '0 0 6px rgba(255,215,0,0.95), 0 0 12px rgba(255,215,0,0.5)',
            pointerEvents: 'none',
            zIndex: 2147483646,
          }}
        />
      ))}
    </>
  );
}
