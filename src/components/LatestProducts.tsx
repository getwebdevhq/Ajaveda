'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { PRODUCTS_DB } from '@/store/products';
import styles from './LatestProducts.module.css';

const LATEST_IDS = ['p1', 'p2', 'p3', 'p4', 'p6'];
const IMAGE_MAP: Record<string, string> = {
  p1: '/diabetes_reversal.jpg',
  p2: '/wellness_kit.jpg',
  p3: '/product_bottle.png',
  p4: '/constipation_supplement.jpg',
  p6: '/hair_oil_product.png',
};

export const LatestProducts = () => {
  const latestList = LATEST_IDS.map(id => PRODUCTS_DB[id]).filter(Boolean);

  return (
    <section className={styles.section} id="latest">
      <div className="container">
        
        <div className={styles.topRow}>
          <div className={styles.header}>
            <span className={styles.eyebrow}>Featured Collection</span>
            <h2 className={styles.sectionTitle}>Introducing Our Latest Formulations</h2>
          </div>
          
          <Link href="#products" className={styles.exploreAllLink}>
            <span>View All Collections</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className={styles.rowScroll}>
          {latestList.map((product) => {
            const imageSrc = IMAGE_MAP[product.id] || '/product_bottle.png';
            return (
              <div key={product.id} className={styles.scrollCard}>
                {product.id === 'p1' && (
                  <div className={styles.newBadge}>
                    <Sparkles size={10} />
                    <span>New Batch</span>
                  </div>
                )}
                
                <div className={styles.imageFrame}>
                  <img src={imageSrc} alt={product.title} className={styles.image} />
                </div>
                
                <div className={styles.cardInfo}>
                  <h3 className={styles.title}>{product.title.replace(' (Blood Group)', '')}</h3>
                  <div className={styles.footer}>
                    <span className={styles.price}>₹{product.price}</span>
                    <Link href={`/products/${product.id}`} className={styles.link}>
                      <span>Explore</span>
                      <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
