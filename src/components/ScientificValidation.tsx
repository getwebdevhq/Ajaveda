import React from 'react';
import styles from './ScientificValidation.module.css';

export const ScientificValidation = () => {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.content}>
            <p className={styles.eyebrow}>Trust & Scientific Validation</p>
            <h2 className={styles.headline}>Backed By Research,<br />Rooted In Ayurveda</h2>
            <p className="text-body-lg">
              Our formulations are not just based on ancient texts — they are continuously evaluated through modern scientific lenses to ensure efficacy and safety.
            </p>
            
            <div className={styles.publication}>
              <p className={styles.publicationText}>
                &ldquo;Integrating Ayurveda in Type 2 Diabetes Care: A Review of Clinical Evidence and Market Practices&rdquo;
              </p>
              <span className={styles.journal}>— Journal of Sustainable Solutions</span>
            </div>

            <div className={styles.certRow}>
              {['AYUSH', 'GMP Certified', 'Research Inspired', 'Holistic Wellness'].map((cert) => (
                <span key={cert} className={styles.certBadge}>{cert}</span>
              ))}
            </div>
          </div>
          
          <div className={styles.visual}>
            <div className={styles.frame}>
              <div className={styles.certificateImage}>
                <img src="/diagnostic.png" alt="Clinical Research Validation" />
              </div>
              <div className={styles.frameBtnRow}>
                <button className={styles.btnOutline}>
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" width="16" height="16"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                  Read Full Research
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
