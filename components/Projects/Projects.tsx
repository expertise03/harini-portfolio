'use client';

import { useState, useCallback } from 'react';
import styles from './Projects.module.css';
import { projects } from '@/data/content';
import type { ProjectEntry } from '@/types/portfolio';

// Per-project accent border colors
const CARD_COLORS = [
  '#FFD700', // BudgetIQ — gold
  '#a855f7', // Tenant Trust — purple
  '#6ec6f5', // DreamOps — blue
  '#34d399', // EV Management — emerald
  '#f472b6', // EMOVERA — pink
];

interface FlipCardProps {
  project: ProjectEntry;
  index: number;
  accentColor: string;
}

function FlipCard({ project, index, accentColor }: FlipCardProps) {
  const [flipped, setFlipped] = useState(false);
  const toggle = useCallback(() => setFlipped((prev) => !prev), []);
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
    }, [toggle]
  );

  const innerClass = [styles.cardInner, flipped ? styles.flipped : ''].join(' ').trim();

  return (
    <div
      className={styles.cardWrapper}
      tabIndex={0}
      role="button"
      aria-pressed={flipped}
      aria-label={`${project.title} — press Enter or Space to flip card`}
      onClick={toggle}
      onKeyDown={handleKeyDown}
      data-index={index}
      style={{ '--card-accent': accentColor } as React.CSSProperties}
    >
      <div className={innerClass}>
        {/* ── Front ─────────────────────────────────────────── */}
        <div className={styles.front} aria-hidden={flipped}>
          <span className={styles.categoryTag}>{project.category}</span>

          <h3 className={styles.projectTitle}>{project.title}</h3>

          <span className={styles.dateRange}>{project.dateRange}</span>

          <div className={styles.badgeRow}>
            {project.techBadges.map((badge) => (
              <span key={badge} className={styles.techBadge}>
                {badge}
              </span>
            ))}
          </div>
        </div>

        {/* ── Back ──────────────────────────────────────────── */}
        <div className={styles.back} aria-hidden={!flipped}>
          <p className={styles.description}>{project.description}</p>

          <span className={styles.roleBadge}>ROLE: {project.role}</span>

          <div className={styles.linksRow}>
            {project.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={styles.linkBtn}
                target="_blank"
                rel="noopener noreferrer"
                /* Prevent card flip from triggering when clicking a link */
                onClick={(e) => e.stopPropagation()}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Section ────────────────────────────────────────────────────
export default function Projects() {
  return (
    <section id="projects" className={styles.section}>
      {/* Header */}
      <p className={styles.sectionTag}>Projects</p>
      <h2 className={styles.heading}>What I&apos;ve Built</h2>

      {/* Grid */}
      <div className={styles.grid}>
        {projects.map((project, i) => (
          <FlipCard key={project.title} project={project} index={i} accentColor={CARD_COLORS[i % CARD_COLORS.length]} />
        ))}
      </div>
    </section>
  );
}
