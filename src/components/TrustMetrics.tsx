'use client';

import React from 'react';
import styles from './TrustMetrics.module.css';

const metrics = [
  {
    value: "260K+",
    label: "Happy Customers",
    desc: "Empowered wellness journeys compiled globally"
  },
  {
    value: "88%",
    label: "Customer Satisfaction",
    desc: "Clinically observed metabolic balance index"
  },
  {
    value: "8+ Years",
    label: "Scientific Experience",
    desc: "Bio-scientific traditional research integration"
  }
];

export const TrustMetrics = () => {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.bar}>
          {metrics.map((m, idx) => (
            <div key={idx} className={styles.metricItem}>
              <div className={styles.valueGlow}></div>
              <h3 className={styles.value}>{m.value}</h3>
              <div className={styles.content}>
                <h4 className={styles.label}>{m.label}</h4>
                <p className={styles.desc}>{m.desc}</p>
              </div>
              {idx < metrics.length - 1 && <div className={styles.divider}></div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
