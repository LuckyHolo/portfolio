import React from 'react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.copy}>YUTO TAKEUCHI — ALL RIGHTS RESERVED</p>
      <div className={styles.tags}>
        <span>00</span>
        <span>01</span>
        <span>02</span>
      </div>
    </footer>
  );
}
