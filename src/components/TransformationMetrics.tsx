import React from 'react';
import Image from 'next/image';
import styles from './TransformationMetrics.module.css';

const metrics = [
  {
    title: 'Blood Sugar Improvement',
    content: 'Significant reduction observed in diagnostic reports. Our personalized approach aims to support HbA1c improvement from 11.5% to 8.1% naturally over 90 days.',
    visual: '/diagnostic.png',
  },
  {
    title: 'Clinical Research',
    content: 'Our formulations are inspired by peer-reviewed publications and traditional Ayurvedic wisdom, bridging the gap between ancient science and modern wellness.',
    icon: (
      <svg className={styles.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24" width="48" height="48" color="var(--color-primary)">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    )
  },
  {
    title: 'Holistic Wellness',
    content: 'We focus on your unique body type and metabolic needs, offering personalized Ayurvedic support that addresses the root cause, not just the symptoms.',
    icon: (
      <svg className={styles.icon} fill="none" stroke="currentColor" viewBox="0 0 24 24" width="48" height="48" color="var(--color-primary)">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
      </svg>
    )
  }
];

export const TransformationMetrics = () => {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={`text-h2 ${styles.title}`}>Scientifically Inspired Transformation</h2>
          <p className="text-body-lg">
            Experience the power of targeted Ayurvedic solutions designed to restore your metabolic balance naturally.
          </p>
        </div>

        <div className={styles.grid}>
          {metrics.map((metric, index) => (
            <div key={index} className={styles.card}>
              <h3 className={styles.cardTitle}>{metric.title}</h3>
              <p className={styles.cardContent}>{metric.content}</p>
              
              {metric.visual ? (
                <div className={styles.visualWrapper}>
                  <Image 
                    src={metric.visual} 
                    alt={metric.title}
                    fill
                  />
                </div>
              ) : (
                <div style={{ marginTop: '2rem' }}>
                  {metric.icon}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
