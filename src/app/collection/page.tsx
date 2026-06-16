import React from 'react';
import type { Metadata } from 'next';
import styles from './page.module.css';
import CollectionView from './CollectionView';

export const metadata: Metadata = {
  title: 'Buy Ayurvedic Medicines Online | Sugar Control, Joint Pain Oil & Digestion',
  description: 'Buy premium certified Ayurvedic medicines and health supplements online. Forest-sourced herbs, lab-screened for heavy metals, and safe to consume alongside allopathy.',
};

export default function CollectionPage() {
  return (
    <main className={styles.page}>
      
      {/* Editorial Header */}
      <section className={styles.hero}>
        <div className={styles.heroGlow}></div>
        <div className="container">
          <h1 className={styles.title}>Sovereign Formulations</h1>
          <p className={styles.subtitle}>
            A curated ecosystem of premium Ayurvedic wellness systems, clinically inspired and engineered to align with your unique metabolic baseline.
          </p>
        </div>
      </section>

      {/* Tabs Control & Showcase */}
      <CollectionView />

    </main>
  );
}
