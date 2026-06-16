'use client';

import React from 'react';
import { Award, CheckCircle, Shield } from 'lucide-react';
import styles from './FounderStory.module.css';

export const FounderStory = () => {
  return (
    <section className={styles.section} id="story">
      <div className="container">
        <div className={styles.grid}>
          
          {/* Left: Premium Editorial Story */}
          <div className={styles.content}>
            <span className={styles.eyebrow}>The AJAVEDA Legacy</span>
            <h2 className={styles.headline}>A Personal Struggle,<br />A Scientific Discovery</h2>
            <div className={styles.bodyText}>
              <p>
                In <strong>1997</strong>, our founder <strong>Yogesh Ohri</strong> was diagnosed with diabetes. Faced with the prospect of standard lifelong allopathic medicines and their cumulative systemic side effects, he set out to find a natural, scientifically structured alternative to support his blood sugar levels.
              </p>
              <p>
                His search led him deep into traditional Ayurvedic pharmacology and modern chromatographic analysis. He discovered a crucial truth: raw traditional herbs vary dramatically in active potency, and a generic prescription does not work for every body type. This inspired the creation of <strong>blood-group-customized formulations</strong>.
              </p>
              <p>
                By standardizing active botanical extracts—such as locking in the exact percentage of Gymnemic Acids in Gurmar or Charantin in Jamun—and screening every batch via ICP-MS for heavy metals (Lead, Mercury, Arsenic), he formulated a safe, consistent metabolic support system that helped stabilize his health and has since served over 250,000 users.
              </p>
            </div>
            
            <div className={styles.trustStrip}>
              <div className={styles.trustItem}>
                <Shield className={styles.trustIcon} />
                <span>Heavy-Metal Screened</span>
              </div>
              <div className={styles.trustItem}>
                <Award className={styles.trustIcon} />
                <span>Standardized Efficacy</span>
              </div>
            </div>
          </div>

          {/* Right: Founder Portrait & Certifications */}
          <div className={styles.visualContainer}>
            <div className={styles.imageFrame}>
              <div className={styles.ambientGlow}></div>
              <img 
                src="/doctor_portrait.png" 
                alt="AJAVEDA Founder & Chief Ayurvedic Physician" 
                className={styles.portrait}
              />
              
              <div className={styles.overlayCard}>
                <div className={styles.overlayHeader}>
                  <CheckCircle size={16} className={styles.checkIcon} />
                  <h4>AYUSH & GMP Compliant</h4>
                </div>
                <p>Produced strictly in state-of-the-art facilities following international WHO-GMP standards.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
