'use client';

import React from 'react';
import { Calendar, PhoneCall, ArrowRight } from 'lucide-react';
import styles from './Consultation.module.css';

export const Consultation = () => {
  return (
    <section className={styles.section} id="consultation">
      <div className="container">
        <div className={styles.banner}>
          <div className={styles.left}>
            <span className={styles.eyebrow}>Expert Guidance</span>
            <h2 className={styles.headline}>Not Sure Which Wellness Solution Is Right For You?</h2>
            <p className={styles.subheadline}>
              Take our interactive assessment to receive personalized recommendations, or connect with our qualified Ayurvedic medical experts for a direct, one-on-one virtual consultation.
            </p>
            
            <div className={styles.features}>
              <div className={styles.feat}>
                <Calendar size={16} className={styles.featIcon} />
                <span>Complimentary 15-Minute Session</span>
              </div>
              <div className={styles.feat}>
                <PhoneCall size={16} className={styles.featIcon} />
                <span>Direct Audio/Video Telemedicine</span>
              </div>
            </div>
          </div>

          <div className={styles.right}>
            <button 
              className={styles.ctaPrimary}
              onClick={() => alert("Consultation booking system initialized. Connecting to practitioner calendar...")}
            >
              <span>Book 1:1 Consultation</span>
              <ArrowRight size={16} />
            </button>
            <a href="#assessment" className={styles.ctaSecondary}>
              Or Take Free Assessment
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
