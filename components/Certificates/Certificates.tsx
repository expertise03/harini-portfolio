'use client';

import { useRef } from 'react';
import { certificates } from '@/data/content';
import styles from './Certificates.module.css';

const ISSUER_COLOR: Record<string, string> = {
  AWS: '#ff9900',
  NPTEL: '#ff8c42',
  IBM: '#4589ff',
};

const ISSUER_BG: Record<string, string> = {
  AWS: 'rgba(255,153,0,0.12)',
  NPTEL: 'rgba(255,140,66,0.12)',
  IBM: 'rgba(69,137,255,0.12)',
};

export default function Certificates() {
  const containerRef = useRef<HTMLDivElement>(null);

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (e.deltaY !== 0) {
      e.preventDefault();
      containerRef.current?.scrollBy({ left: e.deltaY, behavior: 'smooth' });
    }
  };

  return (
    <section id="certificates" className={styles.section}>
      <div className={styles.header}>
        <p className={styles.eyebrow}>CERTIFICATIONS</p>
        <h2 className={styles.heading}>Verified Learning</h2>
        <p className={styles.sub}>Credentials from global institutions</p>
      </div>

      {/* Tree connector line */}
      <div className={styles.treeWrapper}>
        <div className={styles.treeLine} />
        <div ref={containerRef} className={styles.track} onWheel={handleWheel}>
          {certificates.map((cert, i) => (
            <div key={i} className={styles.nodeWrapper}>
              <div className={styles.nodeDot} style={{ background: ISSUER_COLOR[cert.issuer] ?? '#fff' }} />
              <div
                className={styles.card}
                style={{
                  borderTop: `3px solid ${ISSUER_COLOR[cert.issuer] ?? '#fff'}`,
                  background: ISSUER_BG[cert.issuer] ?? 'rgba(255,255,255,0.04)',
                }}
              >
                <div className={styles.issuerRow}>
                  <span className={styles.dot} style={{ background: ISSUER_COLOR[cert.issuer] ?? '#fff' }} />
                  <span className={styles.issuer} style={{ color: ISSUER_COLOR[cert.issuer] ?? '#fff' }}>
                    {cert.issuer}
                  </span>
                </div>
                <p className={styles.name}>{cert.name}</p>
                <p className={styles.date}>{cert.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <p className={styles.hint}>← Scroll horizontally →</p>
    </section>
  );
}
