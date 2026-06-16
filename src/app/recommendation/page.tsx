import React from 'react';
import type { Metadata } from 'next';
import styles from './page.module.css';
import { ShieldAlert } from 'lucide-react';
import RecommendationView from './RecommendationView';

export const metadata: Metadata = {
  title: 'Your Personalized Ayurvedic Recommendation | AJAVEDA',
  description: 'View your personalized Ayurvedic metabolic analysis report, curated stack, and daily lifestyle Dinacharya guidelines.',
};

export default function RecommendationPage() {
  return (
    <main className={styles.page}>
      
      <RecommendationView />

      {/* Compliance Disclaimer Footer */}
      <section className={styles.disclaimerRow}>
        <div className="container" style={{ maxWidth: '800px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
          <ShieldAlert size={20} style={{ color: 'var(--color-gold-accent)', opacity: 0.8 }} />
          <p>
            * These statements have not been evaluated by AYUSH or the FDA. These products are intended to support general metabolic wellness and physiological harmony and are not intended to diagnose, treat, prevent, or cure any disease. Individual responses may vary. Consult an Ayurvedic expert or physician prior to embarking on a new dietary protocol.
          </p>
        </div>
      </section>

    </main>
  );
}
