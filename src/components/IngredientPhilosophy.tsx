'use client';

import React from 'react';
import { Leaf } from 'lucide-react';
import styles from './IngredientPhilosophy.module.css';

const ingredients = [
  {
    name: 'Giloy',
    latin: 'Tinospora cordifolia',
    benefit: 'Revered Ayurvedic immunomodulator supporting systemic metabolic detoxification and balancing Pitta.'
  },
  {
    name: 'Neem',
    latin: 'Azadirachta indica',
    benefit: 'High-trust traditional blood cleanser that regulates blood glucose pathways and purifies bodily fluids.'
  },
  {
    name: 'Methi',
    latin: 'Trigonella foenum-graecum',
    benefit: 'High in soluble galactomannan fibers that delay gastric emptying and slow intestinal sugar absorption.'
  },
  {
    name: 'Vijaysar',
    latin: 'Pterocarpus marsupium',
    benefit: 'Classical botanical extract clinically observed to support pancreatic beta-cell productivity and longevity.'
  },
  {
    name: 'Karela',
    latin: 'Momordica charantia',
    benefit: 'Contains active bitter polypeptides that emulate insulin and enhance muscle cell glucose assimilation.'
  },
  {
    name: 'Ashwagandha',
    latin: 'Withania somnifera',
    benefit: 'Foundational adaptogen that reduces stress-induced cortisol levels, preventing metabolic disruption.'
  }
];

export const IngredientPhilosophy = () => {
  return (
    <section className={styles.section} id="ingredients">
      <div className="container">
        
        <div className={styles.header}>
          <span className={styles.eyebrow}>Botanical Science</span>
          <h2 className={styles.sectionTitle}>36+ Ayurvedic Ingredients</h2>
          <p className={styles.sectionSubtitle}>
            Traditional organic herbs harvested in regional cycles, standardized in molecular labs for precise biomarker counts.
          </p>
        </div>

        <div className={styles.grid}>
          {ingredients.map((ing, idx) => (
            <div key={idx} className={styles.card}>
              <div className={styles.cardHeader}>
                <div className={styles.iconRing}>
                  <Leaf className={styles.leafIcon} />
                </div>
                <div>
                  <span className={styles.latin}>{ing.latin}</span>
                  <h3 className={styles.ingName}>{ing.name}</h3>
                </div>
              </div>
              <p className={styles.benefit}>{ing.benefit}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
