import React from 'react';
import styles from './ShopByConcern.module.css';
import { Button } from './Button';

const categories = [
  {
    name: 'Diabetes Wellness',
    visual: 'linear-gradient(135deg, #1e3c29 0%, #2a5a3d 100%)',
    subtitle: 'Clinically inspired herbal formulations'
  },
  {
    name: 'Digestive Health',
    visual: 'linear-gradient(135deg, #d8c27a 0%, #b8a25a 100%)',
    subtitle: 'Restore gut health naturally'
  },
  {
    name: 'Joint Support',
    visual: 'linear-gradient(135deg, #8daa5b 0%, #6d8a3b 100%)',
    subtitle: 'Mobility and strength through Ayurveda'
  },
  {
    name: 'Metabolic Balance',
    visual: 'linear-gradient(135deg, #1a1a1a 0%, #333333 100%)',
    subtitle: 'Holistic weight and energy management'
  }
];

export const ShopByConcern = () => {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <h2 className={`text-h2 ${styles.title}`}>Targeted Solutions For Your Unique Needs</h2>
          <Button variant="outline">View All Categories</Button>
        </div>

        <div className={styles.grid}>
          {categories.map((category, index) => (
            <a href="/collection" key={index} className={styles.card}>
              <div 
                className={styles.imageWrapper}
                style={{ background: category.visual }}
              />
              <div className={styles.overlay} />
              <div className={styles.content}>
                <h3 className={styles.cardTitle}>{category.name}</h3>
                <p className={styles.cardSubtitle}>{category.subtitle}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
