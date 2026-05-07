import React from 'react';
import Image from 'next/image';
import styles from './Hero.module.css';
import { Button } from './Button';

export const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.content}>
            <h1 className={styles.headline}>
              Targeted Ayurvedic Solutions For Diabetes & Metabolic Wellness
            </h1>
            <p className={styles.subheadline}>
              Clinically inspired herbal formulations crafted for modern lifestyle diseases with Ayurvedic intelligence and holistic care.
            </p>
            
            <div className={styles.ctaGroup}>
              <Button variant="primary">Shop Diabetes Care</Button>
              <Button variant="outline">Take Wellness Assessment</Button>
            </div>

            <div className={styles.trustBadges}>
              {['AYUSH Certified', 'Peer Reviewed Research', '250K+ Customers', 'Clinically Inspired'].map((badge, idx) => (
                <div key={idx} className={styles.badge}>
                  <svg className={styles.badgeIcon} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {badge}
                </div>
              ))}
            </div>
          </div>
          
          <div className={styles.visual}>
            <div className={styles.imageWrapper}>
              <Image 
                src="/hero_product.png" 
                alt="AJAVEDA Premium Herbal Products" 
                fill
                priority
                style={{ objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
