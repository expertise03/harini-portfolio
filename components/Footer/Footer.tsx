import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <span className={styles.left}>
          © {new Date().getFullYear()} Harini P. Built with intelligence.
        </span>
        <span className={styles.centre}>
          Puducherry, India&nbsp;·&nbsp;harini.pazhani03@gmail.com
        </span>
        <div className={styles.right}>
          <a href="https://www.linkedin.com/in/harini-p-24b367327/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://github.com/expertise03" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://www.credly.com/users/harini-p.191fa623" target="_blank" rel="noopener noreferrer">Credly</a>
          <a href="https://g.dev/Harini2027" target="_blank" rel="noopener noreferrer">Google Cloud</a>
        </div>
      </div>
    </footer>
  );
}
