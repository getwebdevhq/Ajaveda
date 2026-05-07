import React from 'react';
import styles from './AuthoritySection.module.css';

const trustPoints = [
  'Peer-reviewed publications',
  'Research-backed ingredients',
  'AYUSH-aligned wellness principles',
  'Holistic health framework'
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
            <h2 className="text-h2">Built Around Holistic Wellness & Research</h2>
            <p className="text-body-lg">
              AJAVEDA was born from a deep respect for traditional Ayurvedic philosophy combined with rigorous modern scientific integration. Our founder envisioned a wellness system that bridges ancient wisdom with clinical evidence.
            </p>
            <p className="text-body">
              We focus on targeted, personalized protocols that support the body's natural healing mechanisms, prioritizing long-term metabolic health over quick fixes.
            </p>
            
            <div className={styles.trustList}>
              {trustPoints.map((point, index) => (
                <div key={index} className={styles.trustItem}>
                  <svg className={styles.icon} fill="currentColor" viewBox="0 0 20 20" width="20" height="20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
