'use client';
import { useState } from 'react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className={styles.nav}>
      <div className={styles.container}>
        <a href="#" className={styles.logo}>
          <span className={styles.logoIcon}>◈</span>
          Horizon
        </a>
        <ul className={`${styles.links} ${menuOpen ? styles.open : ''}`}>
          <li><a href="#features" onClick={() => setMenuOpen(false)}>Features</a></li>
          <li><a href="#how-it-works" onClick={() => setMenuOpen(false)}>How it works</a></li>
          <li><a href="#testimonials" onClick={() => setMenuOpen(false)}>Testimonials</a></li>
          <li><a href="#pricing" onClick={() => setMenuOpen(false)}>Pricing</a></li>
        </ul>
        <div className={styles.actions}>
          <a href="#" className={styles.btnGhost}>Log in</a>
          <a href="#pricing" className={styles.btnPrimary}>Get started</a>
        </div>
        <button
          className={styles.hamburger}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={menuOpen ? styles.spanOpen : ''}></span>
          <span className={menuOpen ? styles.spanOpen : ''}></span>
          <span className={menuOpen ? styles.spanOpen : ''}></span>
        </button>
      </div>
    </nav>
  );
}
