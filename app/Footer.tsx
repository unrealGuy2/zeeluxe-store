import React from 'react';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>
        
        {/* Column 1: Brand & Logo */}
        <div className={styles.column}>
          <h3 className={styles.logo}>ZEE_LUXE</h3>
          <p className={styles.tagline}>
            Style, story and sparkle-in beads
          </p>
        </div>

        {/* Column 2: Quick Links */}
        <div className={styles.column}>
          <h4 className={styles.colTitle}>Shop</h4>
          <ul className={styles.links}>
            <li><a href="#beads">Beads</a></li>
            <li><a href="#caps">Face Caps</a></li>
            <li><a href="#new">New Arrivals</a></li>
          </ul>
        </div>

        {/* Column 3: Socials */}
        <div className={styles.column}>
          <h4 className={styles.colTitle}>Follow Us</h4>
          <ul className={styles.links}>
            <li><a href="#">Instagram</a></li>
            <li><a href="#">Twitter</a></li>
            <li><a href="#">TikTok</a></li>
          </ul>
        </div>

        {/* Column 4: Newsletter */}
        <div className={styles.column}>
          <h4 className={styles.colTitle}>Join The Club</h4>
          <p className={styles.newsletterText}>
            Get 10% off your first order.
          </p>
          <form className={styles.form}>
            <input 
              type="email" 
              placeholder="Enter your email" 
              className={styles.input} 
            />
            <button type="submit" className={styles.button}>
              Subscribe
            </button>
          </form>
        </div>

      </div>
      
      <div className={styles.bottomBar}>
        <p>© {new Date().getFullYear()} Zeeluxe. All Rights Reserved.</p>
      </div>
    </footer>
  );
}