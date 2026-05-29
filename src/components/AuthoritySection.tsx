import React from 'react';
import styles from './AuthoritySection.module.css';

const trustPoints = [
  'Peer-reviewed research-inspired formulations',
  'Traditional Ayurvedic ingredient sourcing',
  'AYUSH-aligned wellness principles',
  'Holistic metabolic health framework'
];

export const AuthoritySection = () => {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.visual}>
            <div className={styles.imageOverlay} />
            <img src="/doctor_portrait.png" alt="Founder Portrait" style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', top: 0, left: 0 }} />
          </div>
          
          <div className={styles.content}>
            <p style={{ color: 'var(--color-gold-accent)', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.15em' }}>
              The AJAVEDA Foundation
            </p>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--color-text-primary)', fontWeight: 500, lineHeight: 1.15 }}>
              Built Around Holistic Wellness &amp; Rigorous Research
            </h2>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.125rem', lineHeight: 1.7 }}>
              AJAVEDA was born from a deep respect for traditional Ayurvedic philosophy combined with modern scientific integration. Our founders envisioned a wellness system that bridges ancient wisdom with clinical evidence.
            </p>
            <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
              We focus on personalized protocols that support the body's natural healing, prioritizing long-term metabolic health over quick fixes.
            </p>
            
            <div className={styles.trustList}>
              {trustPoints.map((point, index) => (
                <div key={index} className={styles.trustItem}>
                  <svg className={styles.icon} fill="currentColor" viewBox="0 0 20 20" width="20" height="20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span style={{ color: 'var(--color-text-secondary)' }}>{point}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
