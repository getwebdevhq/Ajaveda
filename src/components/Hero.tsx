'use client';

import React from 'react';
import { ArrowRight, CheckCircle } from 'lucide-react';
import styles from './Hero.module.css';

export const Hero = () => {
  return (
    <section className={styles.hero}>
      {/* Botanical Background Blur Overlay */}
      <div className={styles.ambientBlur}></div>
      <div className={styles.backgroundPatterns}></div>

      <div className="container">
        <div className={styles.grid}>
          
          {/* Left Block: Narrative, Badges, CTAs */}
          <div className={styles.content}>
            <div className={styles.microTag}>
              <span className={styles.tagDot}></span>
              <span>Advanced Ayurvedic Metabiology</span>
            </div>

            <h1 className={styles.headline}>
              Your Blood Group.<br />Your Wellness Solution.
            </h1>
            
            <p className={styles.subheadline}>
              Personalized Ayurvedic wellness support designed strictly around your blood group, lifestyle, and metabolic needs.
            </p>
            
            <div className={styles.ctaGroup}>
              <a href="#assessment" className={styles.ctaPrimary}>
                <span>Take Wellness Assessment</span>
                <ArrowRight size={16} />
              </a>
              <a href="#products" className={styles.ctaSecondary}>
                <span>View All Products</span>
              </a>
            </div>

            <div className={styles.trustStrip}>
              {['2.6L+ Happy Customers', '36+ Ayurvedic Ingredients', 'Research Inspired', 'AYUSH & GMP Standards'].map((badge, idx) => (
                <div key={idx} className={styles.badgeItem}>
                  <CheckCircle size={14} className={styles.badgeIcon} />
                  <span>{badge}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Block: Premium Floating Render */}
          <div className={styles.visualContainer}>
            <div className={styles.sceneWrapper}>
              <div className={styles.glowSphere}></div>
              <div className={styles.productGlass}>
                <img 
                  src="/diabetes_reversal.jpg" 
                  alt="AJAVEDA Premium Master Formulation Liquid Extract" 
                  className={styles.productImage}
                />
              </div>
              <div className={styles.botanicalOverlayCard}>
                <h4>Standardized Active Biomarkers</h4>
                <p>Gymnemic Acids locked in at 25% for constant cellular response.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
