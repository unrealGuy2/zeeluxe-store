"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '../context/CartContext';
import styles from './CartPage.module.css';

export default function CartPage() {
  const { cartItems, updateQuantity, removeFromCart } = useCart();

  const subtotal = cartItems.reduce((total, item) => {
    const itemPrice = parseFloat(item.price.replace('₦', '').replace(',', ''));
    return total + (itemPrice * item.quantity);
  }, 0);

  return (
    <div className={styles.pageContainer}>
      <h1 className={styles.title}>Your Cart</h1>
      
      {cartItems.length === 0 ? (
        <div className={styles.emptyCart}>
          <p>Your cart is empty.</p>
          <Link href="/" className={styles.continueShopping}>
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className={styles.grid}>
          
          <div className={styles.itemsContainer}>
            {cartItems.map((item) => (
              <div key={item.id} className={styles.cartItem}>
                <div className={styles.itemImage}>
                  <Image
                    src={item.images[0]}
                    alt={item.name}
                    fill
                    sizes="20vw"
                    className={styles.image}
                  />
                </div>
                <div className={styles.itemDetails}>
                  <Link href={`/product/${item.id}`} className={styles.itemName}>
                    {item.name}
                  </Link>
                  <p className={styles.itemPrice}>{item.price}</p>
                  
                  <div className={styles.quantityControls}>
                    <button 
                      className={styles.quantityButton}
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button 
                      className={styles.quantityButton}
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
                
                <div className={styles.itemRemove}>
                  <button 
                    className={styles.removeButton}
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
                
              </div>
            ))}
          </div>

          {/* Column 2: Order Summary */}
          <div className={styles.summaryContainer}>
            <h2 className={styles.summaryTitle}>Order Summary</h2>
            <div className={styles.summaryRow}>
              <span>Subtotal</span>
              <span>₦{subtotal.toLocaleString()}</span>
            </div>
            <div className={styles.summaryRow}>
              <span>Shipping</span>
              <span>Calculated at checkout</span>
            </div>
            <div className={styles.summaryRow_total}>
              <span>Total</span>
              <span>₦{subtotal.toLocaleString()}</span>
            </div>
            
            {/* --- 1. THIS IS THE CHANGE --- */}
            {/* We wrap the button in a Link tag */}
            <Link href="/checkout" className={styles.checkoutButtonLink}>
              <button className={styles.checkoutButton}>
                Proceed to Checkout
              </button>
            </Link>
            {/* --- END OF CHANGE --- */}
            
          </div>

        </div>
      )}
    </div>
  );
}