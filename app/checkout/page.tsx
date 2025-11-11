// 1. This page must be a client component to read the cart
"use client";

import React from 'react';
import { useCart } from '../context/CartContext';
import styles from './CheckoutPage.module.css';

export default function CheckoutPage() {
  // We'll read the cart here to show a summary
  const { cartItems } = useCart();
  
  // Calculate subtotal again
  const subtotal = cartItems.reduce((total, item) => {
    const itemPrice = parseFloat(item.price.replace('₦', '').replace(',', ''));
    return total + (itemPrice * item.quantity);
  }, 0);

  return (
    <div className={styles.pageContainer}>
      <h1 className={styles.title}>Checkout</h1>

      <div className={styles.grid}>
        
        {/* Column 1: Shipping Form */}
        <div className={styles.formContainer}>
          <h2 className={styles.formTitle}>Shipping Information</h2>
          <form className={styles.form}>
            <div className={styles.inputGroup}>
              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" name="email" placeholder="you@example.com" />
            </div>
            
            <div className={styles.inputGroup}>
              <label htmlFor="name">Full Name</label>
              <input type="text" id="name" name="name" placeholder="John Doe" />
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="address">Shipping Address</label>
              <input type="text" id="address" name="address" placeholder="123 Main Street" />
            </div>
            
            <div className={styles.inputRow}>
              <div className={styles.inputGroup}>
                <label htmlFor="city">City</label>
                <input type="text" id="city" name="city" placeholder="Lagos" />
              </div>
              <div className={styles.inputGroup}>
                <label htmlFor="state">State</label>
                <input type="text" id="state" name="state" placeholder="Lagos" />
              </div>
            </div>

            <div className={styles.inputGroup}>
              <label htmlFor="phone">Phone Number</label>
              <input type="tel" id="phone" name="phone" placeholder="+234..." />
            </div>
          </form>
        </div>

        {/* Column 2: Order Summary */}
        <div className={styles.summaryContainer}>
          <h2 className={styles.formTitle}>Your Order</h2>
          {cartItems.map((item) => (
            <div key={item.id} className={styles.summaryItem}>
              <span>{item.name} (x{item.quantity})</span>
              <span>₦{(parseFloat(item.price.replace('₦', '').replace(',', '')) * item.quantity).toLocaleString()}</span>
            </div>
          ))}
          <div className={styles.summaryRow_total}>
            <span>Total</span>
            <span>₦{subtotal.toLocaleString()}</span>
          </div>
          {/* We will add the Paystack button here */}
          <button className={styles.payButton}>
            Pay with Paystack
          </button>
        </div>
        
      </div>
    </div>
  );
}