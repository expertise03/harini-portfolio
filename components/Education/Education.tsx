import { education } from '@/data/content';
import styles from './Education.module.css';

export default function Education() {
  return (
    <section id="education" className={styles.section}>
      <div className={styles.header}>
        <p className={styles.eyebrow}>EDUCATION</p>
        <h2 className={styles.heading}>Academic Background</h2>
        <p className={styles.sub}>Building the foundation of intelligence, one degree at a time.</p>
      </div>

      <div className={styles.cardRow}>
        {education.map((entry, idx) => (
          <article key={idx} className={styles.card}>
            <div className={styles.cardTop}>
              <span className={styles.degreeLabel}>{entry.degree}</span>
              <span className={styles.dates}>{entry.dates}</span>
            </div>
            <h3 className={styles.institution}>{entry.institution}</h3>
            <p className={styles.field}>{entry.field}</p>
            {entry.honors && <p className={styles.honors}>{entry.honors}</p>}
            {entry.grade && (
              <div className={styles.gradeBadge}>
                <span className={styles.gradeValue}>{entry.grade}</span>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
