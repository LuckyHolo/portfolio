import React from 'react';
import Link from 'next/link';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <Link href="/" className={styles.brand}>
          YUTO TAKEUCHI <span className={styles.slash}>/</span> STUDENT
        </Link>
        <span className={styles.meta}>TOKYO, JP // PORTFOLIO 2026</span>
      </div>

      <nav className={styles.nav}>
        <Link href="/" className={styles.navItem}>
          <span className={styles.num}>00</span> TOP
        </Link>
        <Link href="/about" className={styles.navItem}>
          <span className={styles.num}>01</span> ABOUT
        </Link>
        <Link href="/works" className={styles.navItem}>
          <span className={styles.num}>02</span> WORKS
        </Link>
      </nav>
    </header>
  );
}
