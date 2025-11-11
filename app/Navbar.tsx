"use client";

import React from 'react';
import styles from './Navbar.module.css'; 
import { useCart } from './context/CartContext';
// 1. Import Link from Next.js
import Link from 'next/link';

export default function Navbar() {
  const { cartItems } = useCart();
  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className={styles.navbar}>
      <div className={styles.logo}>
        {/* Make the logo a link to home */}
        <Link href="/">ZEE_LUXE</Link>
      </div>
      
      <nav className={styles.navLinks}>
        <ul>
          <li><Link href="/">Home</Link></li>
          <li><Link href="/#featured">Products</Link></li> 
          {/* We'll make these real pages later */}
        </ul>
      </nav>
      
      <div className={styles.cart}>
        {/* 2. Change the <a> tag to a <Link> tag */}
        <Link href="/cart">Cart ({totalItems})</Link>
      </div>
    </header>
  );
}