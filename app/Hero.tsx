import React from 'react';
// Import our new styles for this component
import styles from './Hero.module.css';

export default function Hero() {
  return (
    // 'styles.hero' will be the main container
    <section className={styles.hero}>
      <div className={styles.heroContent}>
        <h1 className={styles.heroHeadline}>
          Style, story and sparkle.
        </h1>
        <p className={styles.heroSubheadline}>
          Discover unique, handcrafted beads and premium face caps.
        </p>
        {/* This is our "Call to Action" button */}
        <a href="#shop" className={styles.heroButton}>
          Shop New Arrivals
        </a>
      </div>
    </section>
  );
}