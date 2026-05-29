'use client';

import React from 'react';
import { ShieldCheck, Award, FileText, CheckCircle2 } from 'lucide-react';
import styles from './Certifications.module.css';

const credentials = [
  {
    icon: <ShieldCheck size={28} className={styles.icon} />,
    title: "WHO-GMP Certified",
    desc: "Good Manufacturing Practices following international standard protocols."
  },
  {
    icon: <Award size={28} className={styles.icon} />,
    title: "ISO 9001:2015",
    desc: "Certified Quality Management Systems for consistent extraction purity."
  },
  {
    icon: <FileText size={28} className={styles.icon} />,
    title: "FDA Compliant",
    desc: "Manufactured in facilities registered and compliant with safety baselines."
  },
  {
    icon: <CheckCircle2 size={28} className={styles.icon} />,
    title: "FSSAI Registered",
    desc: "Food Safety and Standards Authority validation for dietary ingestibles."
  }
];

export const Certifications = () => {
  return (
    <section className={styles.section} id="certifications">
      <div className="container">
        
        <div className={styles.header}>
          <span className={styles.eyebrow}>Trust & Standards</span>
          <h2 className={styles.sectionTitle}>Quality & Certifications</h2>
          <p className={styles.sectionSubtitle}>
            Our manufacturing ecosystem satisfies strict regulatory compliance frameworks, validating the safety and cellular purity of every botanical batch.
          </p>
        </div>

        <div className={styles.grid}>
          {credentials.map((c, idx) => (
            <div key={idx} className={styles.badgeCard}>
              <div className={styles.iconWrapper}>{c.icon}</div>
              <h3 className={styles.title}>{c.title}</h3>
              <p className={styles.desc}>{c.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
