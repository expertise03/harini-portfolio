'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { experiences } from '@/data/content';
import styles from './Experience.module.css';

export default function Experience() {
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!prefersReducedMotion) {
      const items = listRef.current?.querySelectorAll('li');
      if (items) {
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
      }
    }

    // Cleanup ScrollTrigger instances on unmount
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section id="experience" className={styles.section} aria-label="Experience">
      {/* Section header */}
      <header>
        <span className={styles.tag} aria-hidden="true">
          Experience
        </span>
        <h2 className={styles.heading}>Where I&#39;ve Worked</h2>
      </header>

      {/* Timeline */}
      <ul className={styles.timeline} ref={listRef} role="list">
        {experiences.map((exp, index) => (
          <li key={index} className={styles.item}>
            {/* Role · Company */}
            <p>
              <span className={styles.role}>{exp.role}</span>
              <span className={styles.separator} aria-hidden="true">·</span>
              <span className={styles.company}>{exp.company}</span>
            </p>

            {/* Date range + optional location */}
            <span className={styles.meta}>
              {exp.dateRange}
              {exp.location ? ` · ${exp.location}` : ''}
            </span>

            {/* Responsibilities */}
            <ul className={styles.responsibilities} aria-label="Responsibilities">
              {exp.responsibilities.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}
