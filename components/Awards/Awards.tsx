'use client';

import { useEffect, useRef } from 'react';
import { awards, achievements } from '@/data/content';
import styles from './Awards.module.css';

export default function Awards() {
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Guard: respect prefers-reduced-motion
    const prefersReduced =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let cleanup: (() => void) | undefined;

    // Dynamic GSAP import to avoid SSR issues
    (async () => {
      const { default: gsap } = await import('gsap');
      const { ScrollTrigger }  = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      const cards = cardsRef.current
        ? Array.from(
            cardsRef.current.querySelectorAll<HTMLElement>(`.${styles.card}`)
          )
        : [];

      if (cards.length === 0) return;

      gsap.fromTo(
        cards,
        { scale: 0.95, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 85%',
          },
        }
      );

      cleanup = () => {
        ScrollTrigger.getAll().forEach((t) => t.kill());
      };
    })();

    return () => {
      cleanup?.();
    };
  }, []);

  return (
    <section id="awards" className={styles.section}>
      {/* Section header */}
      <span className={styles.tag}>Awards &amp; Achievements</span>
      <h2 className={styles.heading}>Recognition &amp; Excellence</h2>

      {/* Two-column layout */}
      <div className={styles.grid}>
        {/* ── Left: Awards ────────────────────────────────── */}
        <div>
          <span className={styles.colHeading}>Awards</span>
          <div className={styles.cardsGrid} ref={cardsRef}>
            {awards.map((entry) => (
              <article key={entry.name} className={styles.card}>
                {entry.icon && (
                  <span
                    className={styles.cardIcon}
                    aria-hidden="true"
                  >
                    {entry.icon}
                  </span>
                )}
                <h3 className={styles.cardName}>{entry.name}</h3>
                <p className={styles.cardOrg}>{entry.organisation}</p>
              </article>
            ))}
          </div>
        </div>

        {/* ── Right: Achievements ──────────────────────────── */}
        <div>
          <span className={styles.colHeading}>Achievements</span>
          <div
            className={styles.achievementList}
            role="list"
          >
            {achievements.map((entry) => (
              <div
                key={entry.title}
                className={styles.achievementItem}
                role="listitem"
              >
                <span
                  className={styles.achievementBullet}
                  aria-hidden="true"
                >
                  ✦
                </span>
                <div className={styles.achievementContent}>
                  <p className={styles.achievementTitle}>{entry.title}</p>
                  {entry.organisation && (
                    <p className={styles.achievementOrg}>
                      {entry.organisation}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
