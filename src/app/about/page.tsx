import React from 'react';
import type { Metadata } from 'next';
import styles from './page.module.css';
import { Award, Leaf, ShieldAlert, Heart, Compass, CheckCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About AJAVEDA | Safe, Lab-Tested Ayurvedic Medicine Brand',
  description: 'Discover how AJAVEDA delivers standardized forest herbs, AYUSH Ministry approved manufacturing, and third-party certified heavy metal-free wellness products.',
};

export default function AboutPage() {
  return (
    <main className={styles.page}>
      
      {/* Editorial Header */}
      <section className={styles.hero}>
        <div className={styles.heroGlow}></div>
        <div className="container">
          <h1 className={styles.title}>The AJAVEDA Narrative</h1>
          <p className={styles.subtitle}>
            Ayurvedic intelligence meets modern bioscience. We formulate premium wellness solutions designed to support your body's innate metabolic harmony.
          </p>
        </div>
      </section>

      {/* Brand Story & Philosophy */}
      <section className={styles.storySection}>
        <div className="container">
          <div className={styles.storyGrid}>
            
            {/* Left Content */}
            <div className={styles.storyContent}>
              <h2 className={styles.sectionTitle}>
                Ancient Pharmacopoeia. Modern Molecular Precision.
              </h2>
              <div className={styles.storyText}>
                <p>
                  AJAVEDA was established to solve a critical issue in traditional Ayurvedic supplements: <strong>variability in potency</strong>. Raw traditional herbs naturally fluctuate in their active biomarker counts based on soil, rainfall, and harvest conditions. A generic powder cannot guarantee consistent therapeutic support.
                </p>
                <p>
                  We resolved this by integrating modern chromatography and molecular extraction. Every capsule of AJAVEDA contains <strong>standardized active extracts</strong>. By locking in the exact percentage of active compounds (such as Gymnemic Acids in Gurmar or Charantin in Jamun), we deliver high-trust, consistent metabolic support with every dose.
                </p>
                <p>
                  Our formulations are designed around <strong>individual metabolic baselines</strong>. We believe in understanding your body's dosha and lifestyle first, then supplementing strategically with curated Ayurvedic stacks.
                </p>
              </div>
            </div>

            {/* Right Visual Card */}
            <div className={styles.visualCard}>
              <div className={styles.visualCardGlow}></div>
              <h3 className={styles.sealTitle}>
                <Award className="text-gold" style={{ color: 'var(--color-gold-accent)' }} />
                <span>Regulatory Credentials</span>
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'flex', gap: '12px' }}>
                  <CheckCircle size={18} className="text-accent" style={{ color: 'var(--color-accent-green)', flexShrink: 0 }} />
                  <p className="text-small" style={{ margin: 0, color: 'var(--color-text-primary)' }}>
                    <strong>AYUSH Certified Manufacturing</strong>: Produced in state-of-the-art facilities following strict WHO-GMP specifications.
                  </p>
                </div>
                
                <div style={{ display: 'flex', gap: '12px' }}>
                  <CheckCircle size={18} className="text-accent" style={{ color: 'var(--color-accent-green)', flexShrink: 0 }} />
                  <p className="text-small" style={{ margin: 0, color: 'var(--color-text-primary)' }}>
                    <strong>Rigorous Heavy-Metal Screening</strong>: Every batch undergoes ICP-MS molecular testing to guarantee zero lead, mercury, or arsenic accumulation.
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '12px' }}>
                  <CheckCircle size={18} className="text-accent" style={{ color: 'var(--color-accent-green)', flexShrink: 0 }} />
                  <p className="text-small" style={{ margin: 0, color: 'var(--color-text-primary)' }}>
                    <strong>Chemical-Free Clean Extraction</strong>: We utilize pure water and organic ethanol separation processes, never chemical solvents like hexane.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Core Sourcing Values */}
      <section className={styles.valuesSection}>
        <div className="container">
          
          <h2 className={styles.sectionTitle} style={{ textAlign: 'center', marginBottom: '48px' }}>
            Our Foundational Pillars
          </h2>

          <div className={styles.valuesGrid}>
            
            {/* Pillar 1 */}
            <div className={styles.valueCard}>
              <Leaf size={32} className="text-accent" style={{ color: 'var(--color-accent-green)' }} />
              <h3 className={styles.valueTitle}>Ethical Wild-Sourcing</h3>
              <p className={styles.valueDesc}>
                We source our raw herbs from their native forest habitats in the Western Ghats and Himalayan foothills, respecting regional seasonal harvesting cycles to preserve vital plant energy (Prana).
              </p>
            </div>

            {/* Pillar 2 */}
            <div className={styles.valueCard}>
              <Compass size={32} className="text-gold" style={{ color: 'var(--color-gold-accent)' }} />
              <h3 className={styles.valueTitle}>Holistic Dinacharya</h3>
              <p className={styles.valueDesc}>
                We do not believe in magic bullet cures. AJAVEDA formulations are designed to work hand-in-hand with customized daily routines, blood group diets, and active lifestyle habits.
              </p>
            </div>

            {/* Pillar 3 */}
            <div className={styles.valueCard}>
              <Heart size={32} style={{ color: '#ef4444' }} />
              <h3 className={styles.valueTitle}>Modern Ayurvedic Trust</h3>
              <p className={styles.valueDesc}>
                We are committed to absolute transparency. All raw material sourcing registries, peer-reviewed clinical telemetry papers, and batch lab analysis results are open for customer inspection.
              </p>
            </div>

          </div>

        </div>
      </section>

    </main>
  );
}
