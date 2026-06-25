'use client';

import { useEffect, useRef } from 'react';
import { skills } from '@/data/content';
import styles from './Skills.module.css';

const TECHNICAL_LABELS = new Set(['Programming', 'Frameworks & Libraries', 'Tools', 'Technologies']);
const SOFT_LABELS = new Set(['Soft Skills', 'Languages']);

const technical = skills.filter((c) => TECHNICAL_LABELS.has(c.label));
const soft = skills.filter((c) => SOFT_LABELS.has(c.label));

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const init = async () => {
      const { default: gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const pills = sectionRef.current?.querySelectorAll('[data-pill]');
      if (pills) {
        gsap.from(pills, {
          y: 20, opacity: 0, duration: 0.6, ease: 'power3.out', stagger: 0.04,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', toggleActions: 'play none none none' },
        });
      }
    };
    init();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className={styles.section}>
      <p className={styles.eyebrow}>SKILLS</p>
      <h2 className={styles.heading}>My Technical Toolkit</h2>

      <div className={styles.columns}>
        {/* Left — Technical Skills */}
        <div className={styles.column}>
          <div className={styles.columnHeader}>
            <span className={styles.columnIcon}>⚙️</span>
            <h3 className={styles.columnTitle}>Technical Skills</h3>
          </div>
          <div className={styles.pyramid}>
            {technical.map((cat) => (
              <div key={cat.label} className={styles.pyramidRow}>
                <p className={styles.catLabel}>{cat.label}</p>
                <div className={styles.pillRow}>
                  {cat.skills.map((skill) => (
                    <span key={skill} className={styles.pill} data-pill>{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Soft Skills */}
        <div className={styles.column}>
          <div className={styles.columnHeader}>
            <span className={styles.columnIcon}>🧠</span>
            <h3 className={styles.columnTitle}>Soft Skills</h3>
          </div>
          <div className={styles.pyramid}>
            {soft.map((cat) => (
              <div key={cat.label} className={styles.pyramidRow}>
                <p className={styles.catLabel}>{cat.label}</p>
                <div className={styles.pillRow}>
                  {cat.skills.map((skill) => (
                    <span key={skill} className={`${styles.pill} ${styles.pillSoft}`} data-pill>{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
