import React from 'react';
import styles from './RealResults.module.css';

const testimonials = [
  {
    quote: "After integrating the Metabolic Reset System into my routine, I've seen steady improvements in my energy levels and my recent diagnostic reports showed positive changes.",
    name: "Rajesh S.",
    detail: "HbA1c Improved • Verified Buyer",
    initials: "RS"
  },
  {
    quote: "I appreciate the holistic approach. It's not just a quick fix; it's a complete Ayurvedic protocol that addresses the root cause of my digestive issues.",
    name: "Priya M.",
    detail: "Digestive Balance • Verified Buyer",
    initials: "PM"
  },
  {
    quote: "The quality of the ingredients is evident. Having tried many supplements, AJAVEDA stands out for its clinical research and visible results.",
    name: "Anil K.",
    detail: "Joint Support • Verified Buyer",
    initials: "AK"
  }
];

export const RealResults = () => {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <h2 className="text-h2">Real Patient Transformations</h2>
          <p className="text-body-lg" style={{ marginTop: '1.5rem' }}>
            Hear from those who have successfully integrated our Ayurvedic protocols into their modern lifestyles.
          </p>
        </div>

        <div className={styles.grid}>
          {testimonials.map((test, idx) => (
            <div key={idx} className={styles.card}>
              <svg className={styles.quoteIcon} width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
              <p className={styles.quote}>"{test.quote}"</p>
              <div className={styles.author}>
                <div className={styles.avatar}>{test.initials}</div>
                <div className={styles.authorInfo}>
                  <span className={styles.authorName}>{test.name}</span>
                  <span className={styles.authorDetail}>{test.detail}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
