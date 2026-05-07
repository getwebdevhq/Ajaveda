import React from 'react';
import styles from './ScientificValidation.module.css';
import { Button } from './Button';

export const ScientificValidation = () => {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.content}>
            <h2 className={`text-h2 ${styles.headline}`}>Backed By Research, Rooted In Ayurveda</h2>
            <p className="text-body-lg">
              Our products are not just based on ancient texts; they are continuously evaluated through modern scientific lenses to ensure efficacy and safety.
            </p>
            
            <div className={styles.publication}>
              <p className="text-body">
                "Integrating Ayurveda in Type 2 Diabetes Care: A Review of Clinical Evidence and Market Practices"
              </p>
              <span className={styles.journal}>— Journal of Sustainable Solutions</span>
            </div>

            <div>
              <Button variant="primary">Read Research</Button>
            </div>
          </div>
          
          <div className={styles.visual}>
            <div className={styles.frame}>
              <div className={styles.certificateImage} style={{ padding: 0, overflow: 'hidden' }}>
                <img src="/diagnostic.png" alt="Clinical Research" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
