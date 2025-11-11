"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Product } from '@/lib/data'; // Import our product type

export type CartItem = Product & {
  quantity: number;
};

// 1. Define the "shape" of our context's state
type CartContextType = {
  cartItems: CartItem[];
  addToCart: (product: Product) => void;
  // --- ADD NEW FUNCTIONS ---
  updateQuantity: (productId: string, newQuantity: number) => void;
  removeFromCart: (productId: string) => void;
  // --- END OF NEW FUNCTIONS ---
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const addToCart = (product: Product) => {
    const existingItem = cartItems.find(item => item.id === product.id);

    if (existingItem) {
      setCartItems(cartItems.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  };

  // --- 2. IMPLEMENT NEW FUNCTIONS ---
  const updateQuantity = (productId: string, newQuantity: number) => {
    // If quantity is 0 or less, remove the item
    if (newQuantity <= 0) {
      removeFromCart(productId);
    } else {
      // Otherwise, update the quantity for that item
      setCartItems(cartItems.map(item =>
        item.id === productId
          ? { ...item, quantity: newQuantity }
          : item
      ));
    }
  };

  const removeFromCart = (productId: string) => {
    // Filter out the item that matches the productId
    setCartItems(cartItems.filter(item => item.id !== productId));
  };
  // --- END OF IMPLEMENTATION ---


  return (
    // 3. PROVIDE THE NEW FUNCTIONS
    <CartContext.Provider 
      value={{ 
        cartItems, 
        addToCart, 
        updateQuantity, // Add to provider
        removeFromCart  // Add to provider
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};