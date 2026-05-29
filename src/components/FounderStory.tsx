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
            <h2 className={styles.headline}>A Natural Path<br />To Scientific Wellness</h2>
            <div className={styles.bodyText}>
              <p>
                AJAVEDA was established to solve a critical issue in traditional Ayurvedic supplements: <strong>variability in potency</strong>. Raw traditional herbs naturally fluctuate in their active biomarker counts based on soil, rainfall, and seasonal cycles. A generic powder cannot guarantee consistent metabolic support.
              </p>
              <p>
                We resolved this by integrating modern chromatography and molecular extraction. Every protocol of AJAVEDA contains <strong>standardized active extracts</strong>. By locking in the exact percentage of active compounds (such as Gymnemic Acids in Gurmar or Charantin in Jamun), we deliver high-trust, consistent metabolic support.
              </p>
              <p>
                Our formulations are sourced from their native forest habitats in the Western Ghats and Himalayan foothills, respecting regional harvesting cycles to preserve vital plant energy (Prana).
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
