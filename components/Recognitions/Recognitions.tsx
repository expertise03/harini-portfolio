import { recognitions } from '@/data/content';
import styles from './Recognitions.module.css';

/* Per-platform accent colours */
const ACCENT: Record<string, string> = {
  'Credly':               '#FFD700',
  'Credly · Pearson':     '#a855f7',   /* purple */
  'Google Cloud Profile': '#6ec6f5',   /* blue */
  'GDG Member Recognition': '#34d399', /* emerald */
  'Google Skills':        '#6ec6f5',   /* blue */
  'Unstop':               '#FFD700',   /* gold */
  'CodeChef':             '#FF6B00',   /* warm orange */
};

export default function Recognitions() {
  return (
    <section id="recognitions" className={styles.section}>
      <p className={styles.eyebrow}>RECOGNITIONS &amp; BADGES</p>
      <p className={styles.subheading}>Verified credentials across global platforms</p>

      <div className={styles.grid}>
        {recognitions.map((entry) => {
          const accent = ACCENT[entry.platform] ?? '#FFD700';
          return (
            <a
              key={entry.platform}
              href={entry.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.card}
              style={{ borderTop: `3px solid ${accent}` }}
            >
              <span className={styles.icon} aria-hidden="true">{entry.icon}</span>
              <span className={styles.platformName} style={{ color: accent }}>
                {entry.platform}
              </span>
              <span className={styles.label}>{entry.platform}</span>
              <span className={styles.cta}>View →</span>
            </a>
          );
        })}
      </div>
    </section>
  );
}
