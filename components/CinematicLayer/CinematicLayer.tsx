'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const PARTICLE_COUNT = 280;

// Mixed warm color palette: orange, amber, soft peach, white, monitor blue
const WARM_COLORS = [
  new THREE.Color('#FFD700'), // gold
  new THREE.Color('#FFE44D'), // bright gold
  new THREE.Color('#FFA500'), // amber
  new THREE.Color('#ffffff'), // white
  new THREE.Color('#6ec6f5'), // monitor blue
];

/** Creates a glowing disc texture via an offscreen canvas radial gradient */
function createGlowTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const cx = size / 2;
  const cy = size / 2;

  const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, cx);
  gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');    // white centre
  gradient.addColorStop(0.3, 'rgba(255, 215, 0, 0.9)');  // gold mid
  gradient.addColorStop(1, 'rgba(255, 165, 0, 0)');      // transparent edge

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  return new THREE.CanvasTexture(canvas);
}

export default function CinematicLayer() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // ── Renderer ─────────────────────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    // ── Scene & Camera ────────────────────────────────────────────────────────
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 80;

    // ── Particle Texture ──────────────────────────────────────────────────────
    const glowTexture = createGlowTexture();

    // ── Geometry ──────────────────────────────────────────────────────────────
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const colors = new Float32Array(PARTICLE_COUNT * 3);

    // Per-particle animation state
    const phases = new Float32Array(PARTICLE_COUNT);
    const speeds = new Float32Array(PARTICLE_COUNT);
    const baseY = new Float32Array(PARTICLE_COUNT);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      // Sphere-like distribution using rejection sampling approximation
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 30 + Math.random() * 40; // radius range 30–70

      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi) * 0.5; // flatten Z slightly

      positions[i * 3]     = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      baseY[i] = y;

      // Assign a random color from the warm palette
      const col = WARM_COLORS[Math.floor(Math.random() * WARM_COLORS.length)];
      colors[i * 3]     = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;

      // Individual float animation params
      phases[i] = Math.random() * Math.PI * 2;
      speeds[i] = 0.3 + Math.random() * 0.7; // 0.3–1.0
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // ── Material ──────────────────────────────────────────────────────────────
    const material = new THREE.PointsMaterial({
      size: 3,
      map: glowTexture,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      vertexColors: true,
    });

    // ── Points Object ─────────────────────────────────────────────────────────
    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // ── Parallax state ────────────────────────────────────────────────────────
    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const mouseX = (e.clientX / window.innerWidth - 0.5) * 2;  // -1 to 1
      const mouseY = -(e.clientY / window.innerHeight - 0.5) * 2; // -1 to 1
      targetX += (mouseX - targetX) * 0.025;
      targetY += (mouseY - targetY) * 0.025;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // ── Resize handler ────────────────────────────────────────────────────────
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    // ── Animation loop ────────────────────────────────────────────────────────
    let rafId: number;
    let t = 0;

    const animate = () => {
      if (document.visibilityState !== 'visible') {
        rafId = requestAnimationFrame(animate);
        return;
      }

      t += 0.016; // ~60 fps step

      // Sine-wave float per particle
      const pos = geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const floatY = Math.sin(t * speeds[i] + phases[i]) * 1.5;
        pos.setY(i, baseY[i] + floatY);
      }
      pos.needsUpdate = true;

      // Smooth camera parallax
      camera.position.x += (targetX * 8 - camera.position.x) * 0.05;
      camera.position.y += (targetY * 4 - camera.position.y) * 0.05;

      // Global slow rotation
      particles.rotation.z = Math.sin(t * 0.03) * 0.04;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    // ── Cleanup ───────────────────────────────────────────────────────────────
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      glowTexture.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}
