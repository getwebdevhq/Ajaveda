import React from 'react';
import type { Metadata } from 'next';
import styles from './page.module.css';
import ResultsView from './ResultsView';

export const metadata: Metadata = {
  title: 'Real Biometric Results & Customer Stories | AJAVEDA',
  description: 'Track how personalized, blood-group-based Ayurvedic treatments support HbA1c reductions, blood sugar levels, joint mobility, and digestive comfort over 90 days.',
};

export default function ResultsPage() {
  return (
    <main className={styles.page}>
      
      {/* Editorial Header */}
      <section className={styles.hero}>
        <div className={styles.heroGlow}></div>
        <div className="container">
          <h1 className={styles.title}>Real Wellness Transformations</h1>
          <p className={styles.subtitle}>
            Explore the authentic diagnostic telemetry and real-life outcomes compiled from individuals who integrated personalized AJAVEDA systems into their lifestyle.
          </p>
        </div>
      </section>

      <ResultsView />

    </main>
  );
}
