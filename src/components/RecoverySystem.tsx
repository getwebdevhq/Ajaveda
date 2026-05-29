'use client';

import React from 'react';
import { Activity, ShieldAlert, Sparkles, Heart } from 'lucide-react';
import styles from './RecoverySystem.module.css';

const features = [
  {
    icon: <Activity className={styles.icon} />,
    title: "Blood Sugar Support",
    desc: "Standardized active extracts delay starch-to-sugar conversion, enhancing pancreatic insulin sensitivity at a deep molecular level.",
    pill: "Glycemic Stability"
  },
  {
    icon: <Sparkles className={styles.icon} />,
    title: "Natural Ingredients",
    desc: "Wild-sourced herbs screened for absolute purity, guaranteeing zero toxicity, chemical residue, or heavy-metal accumulations.",
    pill: "100% Organic Origin"
  },
  {
    icon: <Heart className={styles.icon} />,
    title: "Lifestyle Wellness",
    desc: "Integrates with custom intermittent fasting protocols and blood group dietary guidelines for long-term health sustainability.",
    pill: "Dinacharya Alignment"
  },
  {
    icon: <ShieldAlert className={styles.icon} />,
    title: "Body Strength Support",
    desc: "Nourishes systemic tissues, counters fatigue symptoms, and protects structural joint cells from oxidative age-induced friction.",
    pill: "Somatic Resilience"
  }
];

export const RecoverySystem = () => {
  return (
    <section className={styles.section} id="recovery">
      <div className="container">
        
        <div className={styles.header}>
          <span className={styles.eyebrow}>Core Efficacy</span>
          <h2 className={styles.sectionTitle}>Recover Wellness With AJAVEDA</h2>
          <p className={styles.sectionSubtitle}>
            Our formulations work synergistically at a cellular level, targeting both local discomfort and systemic metabolic blockages for compound physiological benefits.
          </p>
        </div>

        <div className={styles.grid}>
          {features.map((f, idx) => (
            <div key={idx} className={styles.card}>
              <div className={styles.glow}></div>
              <div className={styles.topRow}>
                <span className={styles.pill}>{f.pill}</span>
                <div className={styles.iconWrapper}>{f.icon}</div>
              </div>
              <h3 className={styles.title}>{f.title}</h3>
              <p className={styles.desc}>{f.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
