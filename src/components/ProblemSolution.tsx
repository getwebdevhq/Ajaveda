'use client';

import React, { useState } from 'react';
import { ShieldAlert, CheckCircle, ArrowRight } from 'lucide-react';
import styles from './ProblemSolution.module.css';

export const ProblemSolution = () => {
  const [activeTab, setActiveTab] = useState<'before' | 'after'>('after');

  return (
    <section className={styles.section} id="transformation">
      <div className="container">
        
        <div className={styles.header}>
          <span className={styles.eyebrow}>Transformation Journey</span>
          <h2 className={styles.sectionTitle}>Many Problems. One Holistic Wellness System.</h2>
          <p className={styles.sectionSubtitle}>
            Traditional Ayurvedic principles focus on purifying deep somatic tissues (Dhatus) and igniting metabolic heat (Agni) to establish lasting baseline health.
          </p>
        </div>

        {/* Premium Interactive Split Showcase */}
        <div className={styles.splitBanner}>
          <div className={styles.toggleRow}>
            <button 
              className={`${styles.toggleBtn} ${activeTab === 'before' ? styles.toggleActiveBefore : ''}`}
              onClick={() => setActiveTab('before')}
            >
              <span>Metabolic Stagnation (Ama)</span>
            </button>
            <button 
              className={`${styles.toggleBtn} ${activeTab === 'after' ? styles.toggleActiveAfter : ''}`}
              onClick={() => setActiveTab('after')}
            >
              <span>Ayurvedic Equilibrium (Ojas)</span>
            </button>
          </div>

          <div className={styles.showcaseContent}>
            {activeTab === 'before' ? (
              <div className={`${styles.pane} ${styles.paneBefore}`}>
                <div className={styles.paneContent}>
                  <div className={styles.statusBadgeBefore}>
                    <ShieldAlert size={14} />
                    <span>Dissonance Baseline</span>
                  </div>
                  <h3 className={styles.paneTitle}>Addressing the Roots of Metabolic Friction</h3>
                  <p className={styles.paneDesc}>
                    When core digestive heat (Agni) weakens, sticky metabolic impurities (Ama) build up in key fat tissues (Medas Dhatu). This creates systemic blockages, leading to unstable blood sugar spikes, chronic fatigue, joint dryness, and digestive slow-downs.
                  </p>
                  
                  <ul className={styles.bulletsList}>
                    <li><strong>Postprandial spikes</strong> and mid-day energy crashes.</li>
                    <li><strong>Sluggish metabolism</strong> and sudden weight imbalances.</li>
                    <li><strong>Dry joint channels</strong> causing continuous movement discomfort.</li>
                    <li><strong>Stagnant digestion</strong> leading to bloating and toxicity.</li>
                  </ul>
                </div>
                <div className={styles.paneVisual}>
                  <div className={styles.chartOverlay}>
                    <span>Fasting Glycemic Variability (HbA1c ~ 11.5%)</span>
                  </div>
                  <img src="/diabetes_plain.jpg" alt="Metabolic Dissonance Graphic" className={styles.visualImg} />
                </div>
              </div>
            ) : (
              <div className={`${styles.pane} ${styles.paneAfter}`}>
                <div className={styles.paneContent}>
                  <div className={styles.statusBadgeAfter}>
                    <CheckCircle size={14} />
                    <span>Holistic Equilibrium</span>
                  </div>
                  <h3 className={styles.paneTitle}>Igniting Systemic Cellular Harmony</h3>
                  <p className={styles.paneDesc}>
                    By introducing high-potency, standardized bitter botanical extracts (Gymnemic Acids, Charantin, Guduchi), the body reactivates pancreatic beta-cells, delays carbohydrate conversion, cleanses gut channels overnight, and lubricates joint tissues.
                  </p>
                  
                  <ul className={styles.bulletsList}>
                    <li><strong>Stable post-meal curves</strong> and clean, lasting energy.</li>
                    <li><strong>Accelerated autophagy</strong> and healthy cellular rejuvenation.</li>
                    <li><strong>Lubricated skeletal channels</strong> for comfortable, agile movement.</li>
                    <li><strong>Cleared digestive channels</strong> and active nutritional absorption.</li>
                  </ul>
                </div>
                <div className={styles.paneVisual}>
                  <div className={styles.chartOverlaySuccess}>
                    <span>Stabilized HbA1c Levels (~ 8.1% average in 90 days)</span>
                  </div>
                  <img src="/diagnostic.png" alt="Ayurvedic Balance Graphic" className={styles.visualImg} />
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </section>
  );
};
