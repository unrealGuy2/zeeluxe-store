import type { Metadata } from 'next'
import './globals.css'
import React from 'react'
// 1. Import our new CartProvider
import { CartProvider } from './context/CartContext';

export const metadata: Metadata = {
  title: 'Zeeluxe',
  description: 'Style, story and sparkle-in beads & caps',
}

type RootLayoutProps = {
  children: React.ReactNode
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>
        {/* 2. Wrap the 'children' with the CartProvider */}
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  )
}