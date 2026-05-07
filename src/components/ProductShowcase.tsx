"use client";

import React, { useState } from 'react';
import styles from './ProductShowcase.module.css';

const products = [
  {
    id: 'p1',
    title: 'Metabolic Reset System',
    description: 'Comprehensive 90-day protocol for blood sugar management and insulin sensitivity.',
    rating: '4.9',
    reviews: '1,204',
    tag: 'Best Seller',
    price: '$120.00',
    image: 'linear-gradient(135deg, #f4f4eb 0%, #e8e8e3 100%)'
  },
  {
    id: 'p2',
    title: 'Advanced GlucoSupport',
    description: 'Targeted formulation featuring high-potency Fenugreek and Jamun extracts.',
    rating: '4.8',
    reviews: '856',
    tag: 'Clinical Strength',
    price: '$65.00',
    image: 'linear-gradient(135deg, #f4f4eb 0%, #e8e8e3 100%)'
  },
  {
    id: 'p3',
    title: 'Digestive Balance',
    description: 'Ayurvedic gut repair blend to support nutrient absorption and healthy metabolism.',
    rating: '4.9',
    reviews: '642',
    tag: 'Highly Rated',
    price: '$55.00',
    image: 'linear-gradient(135deg, #f4f4eb 0%, #e8e8e3 100%)'
  }
];

const ProductCard = ({ product }: { product: any }) => {
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  const handleAdd = () => {
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className={styles.card}>
      <div 
        className={styles.imageWrapper}
      >
        <img 
          src="/product_bottle.png" 
          alt={product.title} 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
        />
      </div>
      
      <h3 className={styles.title}>{product.title}</h3>
      <p className={styles.description}>{product.description}</p>
      
      <div className={styles.meta}>
        <div className={styles.rating}>
          <svg fill="currentColor" viewBox="0 0 20 20" width="16" height="16">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          <span>{product.rating}</span>
          <span style={{ color: 'var(--color-text-light)', fontWeight: 'normal' }}>({product.reviews})</span>
        </div>
        <span className={styles.trustTag}>{product.tag}</span>
      </div>
      
      <div className={styles.actionContainer}>
        <div className={styles.price}>{product.price}</div>
        <div className={styles.cartControls}>
          <div className={styles.quantitySelector}>
            <button 
              className={styles.qtyBtn} 
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
            >
              -
            </button>
            <span className={styles.qtyValue}>{quantity}</span>
            <button 
              className={styles.qtyBtn} 
              onClick={() => setQuantity(quantity + 1)}
            >
              +
            </button>
          </div>
          <button 
            className={`${styles.addButton} ${isAdded ? styles.added : ''} ${isAdded ? styles.addedAnimation : ''}`}
            onClick={handleAdd}
          >
            {isAdded ? (
              <>
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="20" height="20">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Added to Cart
              </>
            ) : (
              'Add to Routine'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export const ProductShowcase = () => {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <h2 className="text-h2">Curated Wellness Formulations</h2>
          <p className="text-body-lg" style={{ marginTop: '1rem' }}>
            Discover our most trusted solutions, scientifically backed and naturally derived.
          </p>
        </div>

        <div className={styles.grid}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};
