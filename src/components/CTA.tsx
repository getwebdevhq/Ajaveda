'use client';

import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import styles from './CTA.module.css';

export const CTA = () => {
  return (
    <section className={styles.section} id="cta-banner">
      <div className={styles.ambientGlow}></div>
      <div className="container">
        <div className={styles.card}>
          <div className={styles.cardContent}>
            <div className={styles.badge}>
              <Sparkles size={12} className={styles.goldText} />
              <span>Personalized Metabiology</span>
            </div>
            
            <h2 className={styles.title}>
              Take Control Of Your<br />Wellness Journey
            </h2>
            
            <p className={styles.subtitle}>
              Unveil your physiological baseline. In 4 minutes, receive a personalized Ayurvedic stack formulated precisely around your blood group, lifestyle, and unique health goals.
            </p>
            
            <a href="#assessment" className={styles.ctaBtn}>
              <span>Start Assessment</span>
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
