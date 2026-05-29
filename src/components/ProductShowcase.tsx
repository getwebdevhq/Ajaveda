'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Heart, Sparkles } from 'lucide-react';
import { PRODUCTS_DB } from '@/store/products';
import styles from './ProductShowcase.module.css';

const SHOWCASE_IDS = ['p1', 'p3', 'p4', 'p5', 'p6', 'p2'];

const IMAGE_MAP: Record<string, string> = {
  p1: '/diabetes_reversal.jpg',
  p2: '/wellness_kit.jpg',
  p3: '/product_bottle.png',
  p4: '/constipation_supplement.jpg',
  p5: '/joint_pain_oil.jpg',
  p6: '/hair_oil_product.png',
};

const ProductCard = ({ product }: { product: typeof PRODUCTS_DB[keyof typeof PRODUCTS_DB] }) => {
  const imageSrc = IMAGE_MAP[product.id] || '/product_bottle.png';
  const firstBenefit = product.benefits[0]?.title || 'Systemic Wellness Support';

  return (
    <div className={styles.card}>
      {product.id === 'p1' && (
        <div className={styles.badge}>
          <Sparkles size={12} />
          <span>Flagship Protocol</span>
        </div>
      )}
      
      <div className={styles.imageContainer}>
        <div className={styles.imageGlow}></div>
        <img 
          src={imageSrc} 
          alt={product.title} 
          className={styles.image} 
        />
      </div>
      
      <div className={styles.content}>
        <div className={styles.metaRow}>
          <span className={styles.category}>{product.category}</span>
          <span className={styles.size}>{product.size}</span>
        </div>
        
        <h3 className={styles.title}>{product.title}</h3>
        
        <p className={styles.description}>
          {product.description.length > 115 
            ? `${product.description.slice(0, 112)}...` 
            : product.description
          }
        </p>

        <div className={styles.benefitTag}>
          <Heart size={12} className={styles.benefitIcon} />
          <span>{firstBenefit}</span>
        </div>

        <div className={styles.footer}>
          <div className={styles.priceContainer}>
            <span className={styles.pricePrefix}>MRP</span>
            <span className={styles.price}>₹{product.price}</span>
          </div>
          <Link href={`/products/${product.id}`} className={styles.ctaLink}>
            <button className={styles.btnExplore}>
              <span>View Details</span>
              <ArrowRight size={14} />
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export const ProductShowcase = () => {
  const showcaseProducts = SHOWCASE_IDS.map(id => PRODUCTS_DB[id]).filter(Boolean);

  return (
    <section className={styles.section} id="products">
      <div className="container">
        
        <div className={styles.header}>
          <span className={styles.eyebrow}>Products With Purpose</span>
          <h2 className={styles.sectionTitle}>Formulations Engineered For Impact</h2>
          <p className={styles.sectionSubtitle}>
            Wellness solutions designed around specific health concerns, bridging classical Ayurvedic therapeutics with modern molecular safety standards.
          </p>
        </div>

        <div className={styles.grid}>
          {showcaseProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

      </div>
    </section>
  );
};
