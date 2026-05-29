'use client';

import React from 'react';
import { Leaf, Activity, Heart, Shield } from 'lucide-react';
import styles from './WellnessExperience.module.css';

const points = [
  {
    icon: <Leaf className={styles.icon} />,
    title: 'Ayurvedic & Natural',
    description: 'We source herbs from native habitats in regional harvesting cycles, ensuring standard organic purity with zero chemical extraction solvents.'
  },
  {
    icon: <Activity className={styles.icon} />,
    title: 'Diabetes Support Focused',
    description: 'Developed to support postprandial glucose metabolism, optimize insulin sensitivity, and nurture pancreatic beta-cell health naturally.'
  },
  {
    icon: <Heart className={styles.icon} />,
    title: 'Holistic Wellness',
    description: 'Formulations work hand-in-hand with customized blood group diets and intermittent fasting routines to address root causes, not symptoms.'
  },
  {
    icon: <Shield className={styles.icon} />,
    title: 'Safe & Sustainable',
    description: 'Every batch undergoes rigorous ICP-MS testing to confirm absolute safety from heavy metals (Lead, Mercury) and modern toxins.'
  }
];

export const WellnessExperience = () => {
  return (
    <section className={styles.section} id="benefits">
      <div className="container">
        
        <div className={styles.header}>
          <span className={styles.eyebrow}>Why AJAVEDA</span>
          <h2 className={styles.sectionTitle}>A Higher Standard Of<br />Ayurvedic Wellness</h2>
          <p className={styles.sectionSubtitle}>
            We exist at the intersection of classical Ayurvedic pharmacopoeia and rigorous modern molecular testing — delivering deep, verified metabolic support.
          </p>
        </div>

        <div className={styles.grid}>
          {points.map((point, idx) => (
            <div key={idx} className={styles.card}>
              <div className={styles.iconWrapper}>
                {point.icon}
              </div>
              <h3 className={styles.cardTitle}>{point.title}</h3>
              <p className={styles.cardDescription}>{point.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
