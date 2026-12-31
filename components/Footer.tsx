import Link from 'next/link';
import styles from './Footer.module.css';
import navStyles from './Header.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.footer__copy}>YUTO TAKEUCHI — ALL RIGHTS RESERVED</p>
      <nav className={navStyles.nav} aria-label="ページナビゲーション">
        <Link href="/" className={navStyles.navItem}>
          <span className={navStyles.num}>00</span> TOP
        </Link>
        <Link href="/about" className={navStyles.navItem}>
          <span className={navStyles.num}>01</span> ABOUT
        </Link>
        <Link href="/works" className={navStyles.navItem}>
          <span className={navStyles.num}>02</span> WORKS
        </Link>
      </nav>
    </footer>
  );
}
