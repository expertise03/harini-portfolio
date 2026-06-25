'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { stats } from '@/data/content';
import styles from './About.module.css';

// Register ScrollTrigger plugin once at module level
gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    // Guard behind prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!prefersReducedMotion) {
      const ctx = gsap.context(() => {
        gsap.from(sectionRef.current?.children ?? [], {
          opacity: 0,
          y: 40,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        });
      }, sectionRef);

      return () => ctx.revert();
    }
  }, []);

  return (
    <section
      id="about"
      className={styles.section}
      aria-label="About Harini"
    >
      {/* Inner centred column — sectionRef targets this so GSAP
          stagger animates each direct child in order */}
      <div ref={sectionRef} className={styles.inner}>
        {/* 1. Accent vertical line */}
        <div className={styles.accentLine} aria-hidden="true" />

        {/* 2. Tag */}
        <span className={styles.tag}>About</span>

        {/* 3. Heading */}
        <h2 className={styles.heading}>
          Engineering intelligence,
          <br />
          <span className={styles.gradientText}>one model at a time.</span>
        </h2>

        {/* 4. Body paragraph */}
        <p className={styles.body}>
          Final-year B.Tech student in AI &amp; Data Science (CGPA 9.33) at Sri
          Manakula Vinayagar Engineering College, Puducherry. Building ML
          pipelines, agentic AI systems, and full-stack products that bridge
          intelligent backends with seamless interfaces.
        </p>

        {/* 5. Stats row */}
        <div className={styles.stats} aria-label="Key stats">
          {stats.map((stat) => (
            <div key={stat.label} className={styles.stat}>
              <span className={styles.statValue}>{stat.value}</span>
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
