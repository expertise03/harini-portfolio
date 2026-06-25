'use client';

import styles from './Contact.module.css';

export default function Contact() {
  return (
    <section id="contact" className={styles.section}>
      <div className={styles.inner}>
        <p className={styles.eyebrow}>GET IN TOUCH</p>
        <h2 className={styles.heading}>
          Let&apos;s build something<br />
          <span className={styles.gradient}>intelligent</span> together.
        </h2>

        {/* Reach-out cards row */}
        <div className={styles.reachRow}>
          <a href="mailto:harini.pazhani03@gmail.com" className={`${styles.reachCard} ${styles.emailCard}`}>
            <span className={styles.reachIcon}>✉️</span>
            <span className={styles.reachLabel}>Email</span>
            <span className={styles.reachValue}>harini.pazhani03@gmail.com</span>
          </a>
          <a href="https://www.linkedin.com/in/harini-p-24b367327/" target="_blank" rel="noopener noreferrer" className={`${styles.reachCard} ${styles.linkedinCard}`}>
            <span className={styles.reachIcon}>💼</span>
            <span className={styles.reachLabel}>LinkedIn</span>
            <span className={styles.reachValue}>harini-p-24b367327</span>
          </a>
          <a href="https://github.com/expertise03" target="_blank" rel="noopener noreferrer" className={`${styles.reachCard} ${styles.githubCard}`}>
            <span className={styles.reachIcon}>🐙</span>
            <span className={styles.reachLabel}>GitHub</span>
            <span className={styles.reachValue}>expertise03</span>
          </a>
          <div className={`${styles.reachCard} ${styles.phoneCard}`}>
            <span className={styles.reachIcon}>📞</span>
            <span className={styles.reachLabel}>Phone</span>
            <span className={styles.reachValue}>+91 9943402878</span>
          </div>
          <div className={`${styles.reachCard} ${styles.locationCard}`}>
            <span className={styles.reachIcon}>📍</span>
            <span className={styles.reachLabel}>Location</span>
            <span className={styles.reachValue}>Puducherry, India</span>
          </div>
        </div>

        {/* Recognition badges */}
        <div className={styles.badgeSection}>
          <p className={styles.badgeSectionLabel}>Verified Profiles</p>
          <div className={styles.badgeRow}>
            {[
              { label: 'Credly', href: 'https://www.credly.com/users/harini-p.191fa623', color: '#FFD700' },
              { label: 'Credly · Pearson', href: 'https://www.credly.com/users/harini-p.6b2f3dd2', color: '#a855f7' },
              { label: 'Google Cloud', href: 'https://g.dev/Harini2027', color: '#6ec6f5' },
              { label: 'GDG Badges', href: 'https://www.skills.google/profile/badges', color: '#34d399' },
              { label: 'Google Skills', href: 'https://www.skills.google/public_profiles/65d0b8ad-a32d-495c-822c-efbb5fb83e45', color: '#6ec6f5' },
              { label: 'Unstop', href: 'https://unstop.com/u/HARINI_P', color: '#FFD700' },
              { label: 'CodeChef', href: 'https://www.codechef.com/users/smvec_23uai037', color: '#FF6B00' },
            ].map((b) => (
              <a
                key={b.label}
                href={b.href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.badge}
                style={{ borderColor: `${b.color}40`, color: b.color }}
              >
                {b.label} →
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
