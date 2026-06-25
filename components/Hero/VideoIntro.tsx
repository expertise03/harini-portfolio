'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import styles from './VideoIntro.module.css';

export default function VideoIntro() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [showBadge, setShowBadge] = useState(true);

  const videoRef     = useRef<HTMLVideoElement>(null);
  const plateRef     = useRef<HTMLDivElement>(null);
  const taglineRef   = useRef<HTMLSpanElement>(null);
  const nameRef      = useRef<HTMLHeadingElement>(null);
  const subtitleRef  = useRef<HTMLParagraphElement>(null);
  const scrollRef    = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setShowBadge(false), 4000);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // set initial states
    gsap.set(plateRef.current, { opacity: 0, x: -50 });
    gsap.set([taglineRef.current, nameRef.current, subtitleRef.current, scrollRef.current], { opacity: 0, y: 20 });

    const tl = gsap.timeline({ delay: 0.5 });
    tl.to(plateRef.current,    { opacity: 1, x: 0,  duration: 0.9, ease: 'power3.out' })
      .to(taglineRef.current,  { opacity: 1, y: 0,  duration: 0.7, ease: 'power3.out' }, '-=0.5')
      .to(nameRef.current,     { opacity: 1, y: 0,  duration: 0.8, ease: 'power4.out' }, '-=0.5')
      .to(subtitleRef.current, { opacity: 1, y: 0,  duration: 0.7, ease: 'power3.out' }, '-=0.5')
      .to(scrollRef.current,   { opacity: 1, y: 0,  duration: 0.6, ease: 'power2.out' }, '-=0.3');
  }, []);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) { videoRef.current.pause(); } else { videoRef.current.play(); }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <section className={styles.hero}>
      {/* Blurred ambient BG */}
      <video className={styles.videoAmbient} src="/final_video.mp4" autoPlay loop muted playsInline />

      {/* Main video */}
      <video
        ref={videoRef}
        className={styles.videoMain}
        src="/final_video.mp4"
        autoPlay loop muted playsInline
        aria-label="Harini P introducing herself"
      />

      {/* Minimal glass tint */}
      <div className={styles.glassPanel} />

      {/* Gradient overlays */}
      <div className={styles.overlayLeftCinematic} />
      <div className={styles.overlayBottomVignette} />
      <div className={styles.overlayTopBurn} />
      <div className={styles.overlayGoldRadial} />
      <div className={styles.overlayRightEdge} />

      {/* Floating orbs */}
      <div className={`${styles.orb} ${styles.orb1}`} />
      <div className={`${styles.orb} ${styles.orb2}`} />
      <div className={`${styles.orb} ${styles.orb3}`} />

      {/* Glitter sparkles */}
      <div className={styles.scanLine} />

      {/* Corner brackets */}
      <div className={styles.cornerTL} />
      <div className={styles.cornerBR} />

      {/* ── Name plate ── */}
      <div ref={plateRef} className={styles.namePlate}>
        <div className={styles.content}>

          {/* Tagline above name */}
          <span ref={taglineRef} className={styles.tagline}>
            AI · ML · Fullstack Engineer
          </span>

          {/* HARINI P — single line */}
          <h1 ref={nameRef} className={styles.nameFirst}>
            HARINI <span className={styles.nameLastInline}>P</span>
          </h1>

          {/* Subtitle */}
          <p ref={subtitleRef} className={styles.subtitle}>
            Building Intelligent Systems with AI, ML &amp; Autonomous Agents.
          </p>

        </div>
      </div>

      {/* Video controls */}
      <div className={styles.videoControls}>
        <button onClick={togglePlay} className={styles.controlButton}
          aria-label={isPlaying ? 'Pause' : 'Play'} type="button">
          {isPlaying ? '⏸' : '▶'}
        </button>
        <button onClick={toggleMute} className={styles.controlButton}
          aria-label={isMuted ? 'Unmute' : 'Mute'} type="button">
          {isMuted ? '🔇' : '🔊'}
        </button>
      </div>

      {/* Sound badge */}
      {showBadge && (
        <div className={styles.soundBadge}>
          <span className={styles.pulseDot} />
          <span className={styles.badgeText}>Tap for sound</span>
        </div>
      )}

      {/* Scroll indicator */}
      <div
        ref={scrollRef}
        className={styles.scrollIndicator}
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === 'Enter') document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }); }}
        aria-label="Scroll to About"
      >
        <span className={styles.scrollText}>SCROLL</span>
        <div className={styles.scrollLine} />
      </div>
    </section>
  );
}
