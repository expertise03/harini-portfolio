'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { leadership } from '@/data/content';
import styles from './Leadership.module.css';

gsap.registerPlugin(ScrollTrigger);

export default function Leadership() {
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion || !listRef.current) return;

    const items = listRef.current.querySelectorAll('li');

    gsap.from(items, {
      x: -40,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      stagger: 0.12,
      scrollTrigger: {
        trigger: listRef.current,
        start: 'top 80%',
        toggleActions: 'play none none none',
      },
    });
  }, []);

  return (
    <section id="leadership" className={styles.leadership}>
      <div className={styles.container}>
        <span className={styles.tag}>LEADERSHIP</span>
        <h2 className={styles.heading}>Community &amp; Impact</h2>

        <ul ref={listRef} className={styles.timeline}>
          {leadership.map((entry, index) => (
            <li key={index} className={styles.timelineItem}>
              <div className={styles.content}>
                <div className={styles.topLine}>
                  <span className={styles.role}>{entry.role}</span>
                  <span className={styles.separator}>·</span>
                  <span className={styles.organisation}>{entry.organisation}</span>
                </div>
                <div className={styles.duration}>{entry.duration}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
