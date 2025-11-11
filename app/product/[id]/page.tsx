"use client";

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { products, Product } from '../../../lib/data';
import styles from './ProductPage.module.css';
// 1. Import our new useCart hook
import { useCart } from '../../context/CartContext';

export default function ProductPage() {
  const params = useParams();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const product = products.find(p => p.id === id);

  const [selectedImage, setSelectedImage] = useState(product?.images[0]);
  
  // 2. Get the addToCart function from our hook
  const { addToCart } = useCart();

  if (!product) {
    return (
      <div>
        <h1>Product not found</h1>
        <p>Could not find a product with ID: {id}</p>
      </div>
    );
  }

  const handleThumbnailClick = (image: string) => {
    setSelectedImage(image);
  };

  // 3. Create a handler for the button click
  const handleAddToCart = () => {
    addToCart(product);
    // Optional: Show a confirmation message
    alert(`${product.name} added to cart!`);
  };

  return (
    <div className={styles.pageContainer}>
      <div className={styles.grid}>
        
        {/* Column 1: Product Image Gallery */}
        <div className={styles.galleryContainer}>
          <div className={styles.mainImageContainer}>
            <Image 
              src={selectedImage || product.images[0]}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, 55vw"
              className={styles.productImage}
            />
          </div>
          
          <div className={styles.thumbnailGrid}>
            {product.images.map((image, index) => (
              <button
                key={index}
                className={`${styles.thumbnailButton} ${
                  selectedImage === image ? styles.activeThumbnail : ''
                }`}
                onClick={() => handleThumbnailClick(image)}
              >
                <Image
                  src={image}
                  alt={`${product.name} thumbnail ${index + 1}`}
                  fill
                  sizes="20vw"
                  className={styles.thumbnailImage}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Column 2: Product Details */}
        <div className={styles.detailsContainer}>
          <h1 className={styles.productName}>{product.name}</h1>
          <p className={styles.productPrice}>{product.price}</p>
          <p className={styles.productDescription}>{product.description}</p>
          
          {/* 4. Update the button to use the new handler */}
          <button 
            className={styles.cartButton} 
            onClick={handleAddToCart}
          >
            Add to Cart
          </button>
        </div>

      </div>
    </div>
  );
}