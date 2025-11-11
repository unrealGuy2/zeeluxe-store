"use client";

import React from 'react';
import { useInView } from 'react-intersection-observer';
import styles from './Featured.module.css';
import Link from 'next/link';
import Image from 'next/image';
// We updated the 'Product' type, but this import is still correct
import { products, Product } from '../lib/data';

const ProductCard = ({ product }: { product: Product }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <Link href={`/product/${product.id}`} className={styles.cardLink}>
      <div 
        ref={ref} 
        className={`${styles.card} ${inView ? styles.visible : ''}`}
      >
        <div className={styles.imageContainer}>
          <Image 
            // THE FIX: Use the FIRST image from the array
            src={product.images[0]} 
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className={styles.cardImage}
          />
        </div>
        <h3 className={styles.cardName}>{product.name}</h3>
        <p className={styles.cardPrice}>{product.price}</p>
      </div>
    </Link>
  );
};

export default function Featured() {
  return (
    <section className={styles.featuredSection}>
      <h2 className={styles.title}>Featured Products</h2>
      <div className={styles.grid}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}