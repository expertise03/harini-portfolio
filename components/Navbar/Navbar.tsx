'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import styles from './Navbar.module.css';

// ── Types ──────────────────────────────────────────────────────
interface NavLink {
  id: string;
  label: string;
}

const NAV_LINKS: NavLink[] = [
  { id: 'about',        label: 'About'        },
  { id: 'experience',   label: 'Experience'   },
  { id: 'projects',     label: 'Projects'     },
  { id: 'skills',       label: 'Skills'       },
  { id: 'education',    label: 'Education'    },
  { id: 'awards',       label: 'Awards'       },
  { id: 'recognitions', label: 'Recognitions' },
  { id: 'contact',      label: 'Contact'      },
];

// ── Component ──────────────────────────────────────────────────
export default function Navbar() {
  const [hidden, setHidden]              = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [menuOpen, setMenuOpen]          = useState(false);

  const prevScrollY = useRef(0);
  const navRef      = useRef<HTMLElement>(null);

  // ── Scroll hide / show ───────────────────────────────────────
  useEffect(() => {
    prevScrollY.current = window.scrollY;

    const handleScroll = () => {
      const current = window.scrollY;
      const prev    = prevScrollY.current;

      if (current > prev && current > 100) {
        // Scrolling down past 100 px → hide
        setHidden(true);
      } else {
        // Scrolling up → reveal
        setHidden(false);
      }

      prevScrollY.current = current;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // ── Active section via IntersectionObserver ──────────────────
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );

    const targets = NAV_LINKS.map(({ id }) =>
      document.getElementById(id)
    ).filter(Boolean) as HTMLElement[];

    targets.forEach((el) => observer.observe(el));

    return () => {
      targets.forEach((el) => observer.unobserve(el));
    };
  }, []);

  // ── Close overlay on ESC ─────────────────────────────────────
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [menuOpen]);

  // ── Prevent body scroll while overlay is open ───────────────
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  // ── Smooth scroll on link click ──────────────────────────────
  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
      e.preventDefault();
      setMenuOpen(false);
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    []
  );

  // ── Render ───────────────────────────────────────────────────
  const navClass = [
    styles.navbar,
    hidden ? styles.navbarHidden : styles.navbarVisible,
  ].join(' ');

  return (
    <>
      <nav
        ref={navRef}
        className={navClass}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className={styles.inner}>
          {/* Logo */}
          <a
            href="#"
            className={styles.logo}
            aria-label="Back to top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            H·P
          </a>

          {/* Desktop links */}
          <ul className={styles.links} role="list">
            {NAV_LINKS.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={[
                    styles.link,
                    activeSection === id ? styles.linkActive : '',
                  ].join(' ').trim()}
                  aria-label={`Go to ${label} section`}
                  aria-current={activeSection === id ? 'location' : undefined}
                  onClick={(e) => handleNavClick(e, id)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          {/* Hamburger (mobile) */}
          <button
            className={[
              styles.hamburger,
              menuOpen ? styles.hamburgerOpen : '',
            ].join(' ').trim()}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-overlay"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className={styles.bar} aria-hidden="true" />
            <span className={styles.bar} aria-hidden="true" />
            <span className={styles.bar} aria-hidden="true" />
          </button>
        </div>
      </nav>

      {/* Mobile full-screen overlay */}
      <div
        id="mobile-nav-overlay"
        className={[
          styles.overlay,
          menuOpen ? styles.overlayOpen : '',
        ].join(' ').trim()}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
      >
        <ul className={styles.overlayLinks} role="list">
          {NAV_LINKS.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className={[
                  styles.overlayLink,
                  activeSection === id ? styles.overlayLinkActive : '',
                ].join(' ').trim()}
                aria-label={`Go to ${label} section`}
                aria-current={activeSection === id ? 'location' : undefined}
                onClick={(e) => handleNavClick(e, id)}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
