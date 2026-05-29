import React from 'react';
import styles from './RealResults.module.css';

const testimonials = [
  {
    quote: "After integrating the Metabolic Balancer into my routine, my energy levels are consistently better and my last report showed meaningful positive changes.",
    name: "Rajesh S.",
    detail: "Metabolic Wellness Journey",
    initials: "RS"
  },
  {
    quote: "I appreciate the holistic approach. It's not just a supplement; it's a complete Ayurvedic protocol that addresses the root cause of my digestive concerns.",
    name: "Priya M.",
    detail: "Digestive Wellness Journey",
    initials: "PM"
  },
  {
    quote: "The quality of the formulation is evident. Having tried many options, AJAVEDA stands out for its research foundation and genuinely noticeable results.",
    name: "Anil K.",
    detail: "Joint Support Journey",
    initials: "AK"
  }
];

export const RealResults = () => {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <span className={styles.eyebrow}>Transformation Stories</span>
          <h2 className={styles.sectionTitle}>Real Wellness Journeys</h2>
          <p className={styles.sectionSubtitle}>
            Hear from those who have successfully integrated our Ayurvedic protocols into their modern lifestyles.
          </p>
        </div>

        <div className={styles.grid}>
          {testimonials.map((test, idx) => (
            <div key={idx} className={styles.card}>
              <svg className={styles.quoteIcon} width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
              <p className={styles.quote}>&ldquo;{test.quote}&rdquo;</p>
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
