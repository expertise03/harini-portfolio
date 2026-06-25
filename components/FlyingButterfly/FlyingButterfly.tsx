'use client';

import { useEffect, useRef } from 'react';

export default function FlyingButterfly() {
  const bfRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bf = bfRef.current;
    if (!bf) return;

    // Current position & velocity
    let x = window.innerWidth  * 0.5;
    let y = window.innerHeight * 0.3;
    let vx = 1.2;
    let vy = 0.8;

    // Target the butterfly wanders toward
    let tx = x + 200;
    let ty = y + 100;

    // Pick a new random wander target
    const newTarget = () => {
      tx = Math.random() * (window.innerWidth  - 120) + 60;
      ty = Math.random() * (window.innerHeight - 120) + 60;
    };
    newTarget();

    // Change target every 2–4 seconds
    let targetTimer = setInterval(newTarget, 2500 + Math.random() * 1500);

    let raf: number;
    let angle = 0; // body tilt

    const tick = () => {
      // Steer toward target
      const dx = tx - x;
      const dy = ty - y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist > 8) {
        vx += (dx / dist) * 0.18;
        vy += (dy / dist) * 0.18;
      } else {
        newTarget();
      }

      // Speed cap
      const speed = Math.sqrt(vx * vx + vy * vy);
      const maxSpeed = 3.5;
      if (speed > maxSpeed) {
        vx = (vx / speed) * maxSpeed;
        vy = (vy / speed) * maxSpeed;
      }

      // Friction
      vx *= 0.97;
      vy *= 0.97;

      x += vx;
      y += vy;

      // Soft bounce off viewport edges (account for scroll)
      const maxX = window.innerWidth  - 80;
      const maxY = window.innerHeight - 80;
      if (x < 40)   { x = 40;   vx = Math.abs(vx); }
      if (x > maxX) { x = maxX; vx = -Math.abs(vx); }
      if (y < 40)   { y = 40;   vy = Math.abs(vy); }
      if (y > maxY) { y = maxY; vy = -Math.abs(vy); }

      // Tilt based on horizontal movement
      angle = vx * 8;

      // Apply
      bf.style.left      = `${x - 30}px`;
      bf.style.top       = `${y - 35}px`;
      bf.style.transform = `rotate(${angle}deg)`;

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      clearInterval(targetTimer);
    };
  }, []);

  return (
    <div
      ref={bfRef}
      style={{
        position: 'fixed',
        left: '50%',
        top: '30%',
        width: '60px',
        height: '70px',
        pointerEvents: 'none',
        zIndex: 9999,
      }}
    >
      <svg
        width="60" height="70"
        viewBox="0 0 60 70"
        style={{
          overflow: 'visible',
          filter:
            'drop-shadow(0 0 8px #FFD700) drop-shadow(0 0 20px rgba(255,215,0,0.6)) drop-shadow(0 0 40px rgba(255,215,0,0.25))',
        }}
      >
        <defs>
          {/* Upper left wing */}
          <radialGradient id="fwUL" cx="65%" cy="35%" r="65%">
            <stop offset="0%"   stopColor="#FFFAAA" />
            <stop offset="40%"  stopColor="#FFD700" />
            <stop offset="75%"  stopColor="#FF9A00" />
            <stop offset="100%" stopColor="#FF6B00" stopOpacity="0.6" />
          </radialGradient>
          {/* Upper right wing */}
          <radialGradient id="fwUR" cx="35%" cy="35%" r="65%">
            <stop offset="0%"   stopColor="#FFFAAA" />
            <stop offset="40%"  stopColor="#FFD700" />
            <stop offset="75%"  stopColor="#a855f7" />
            <stop offset="100%" stopColor="#6ec6f5" stopOpacity="0.6" />
          </radialGradient>
          {/* Lower left wing */}
          <radialGradient id="fwLL" cx="65%" cy="50%" r="60%">
            <stop offset="0%"   stopColor="#FFD700" />
            <stop offset="100%" stopColor="#FF6B00" stopOpacity="0.5" />
          </radialGradient>
          {/* Lower right wing */}
          <radialGradient id="fwLR" cx="35%" cy="50%" r="60%">
            <stop offset="0%"   stopColor="#FFD700" />
            <stop offset="100%" stopColor="#34d399" stopOpacity="0.5" />
          </radialGradient>
        </defs>

        {/* Left upper wing */}
        <ellipse cx="16" cy="24" rx="16" ry="24"
          fill="url(#fwUL)" opacity="0.95"
          style={{ transformOrigin: '30px 35px', animation: 'fwL 0.25s ease-in-out infinite alternate' }}
        />
        {/* Left lower wing */}
        <ellipse cx="14" cy="50" rx="11" ry="14"
          fill="url(#fwLL)" opacity="0.85"
          style={{ transformOrigin: '30px 35px', animation: 'fwL 0.25s ease-in-out infinite alternate' }}
        />
        {/* Right upper wing */}
        <ellipse cx="44" cy="24" rx="16" ry="24"
          fill="url(#fwUR)" opacity="0.95"
          style={{ transformOrigin: '30px 35px', animation: 'fwR 0.25s ease-in-out infinite alternate' }}
        />
        {/* Right lower wing */}
        <ellipse cx="46" cy="50" rx="11" ry="14"
          fill="url(#fwLR)" opacity="0.85"
          style={{ transformOrigin: '30px 35px', animation: 'fwR 0.25s ease-in-out infinite alternate' }}
        />

        {/* Body */}
        <ellipse cx="30" cy="35" rx="3" ry="16"
          fill="#FFE866"
          style={{ filter: 'drop-shadow(0 0 6px #FFD700)' }}
        />

        {/* Head dot */}
        <circle cx="30" cy="17" r="3.5" fill="#FFE44D" />

        {/* Antennae */}
        <path d="M29 18 Q24 10 20 7" stroke="#FFD700" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        <path d="M31 18 Q36 10 40 7" stroke="#FFD700" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        <circle cx="20" cy="6.5" r="2.2" fill="#FFE44D" />
        <circle cx="40" cy="6.5" r="2.2" fill="#FFE44D" />

        {/* Wing detail lines */}
        <path d="M30 35 Q22 28 16 20" stroke="rgba(255,215,0,0.3)" strokeWidth="0.8" fill="none" />
        <path d="M30 35 Q38 28 44 20" stroke="rgba(255,215,0,0.3)" strokeWidth="0.8" fill="none" />
        <path d="M30 40 Q20 48 14 56" stroke="rgba(255,165,0,0.25)" strokeWidth="0.8" fill="none" />
        <path d="M30 40 Q40 48 46 56" stroke="rgba(168,85,247,0.25)" strokeWidth="0.8" fill="none" />
      </svg>

      <style>{`
        @keyframes fwL {
          0%   { transform: rotateY(0deg)   rotateZ(-3deg) scaleY(1);    }
          100% { transform: rotateY(65deg)  rotateZ(5deg)  scaleY(0.88); }
        }
        @keyframes fwR {
          0%   { transform: rotateY(0deg)   rotateZ(3deg)  scaleY(1);    }
          100% { transform: rotateY(-65deg) rotateZ(-5deg) scaleY(0.88); }
        }
      `}</style>
    </div>
  );
}
