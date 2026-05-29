'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, Heart, HelpCircle, Activity, ShieldAlert } from 'lucide-react';
import styles from './BloodGroupMatch.module.css';

interface BloodProfile {
  group: string;
  dosha: string;
  metabolism: string;
  dietaryStrengths: string[];
  dietaryAvoid: string[];
  matchedProduct: string;
  matchedProductId: string;
  summary: string;
}

const BLOOD_PROFILES: Record<string, BloodProfile> = {
  'O+': {
    group: 'O+',
    dosha: 'Kapha-Pitta Balancing',
    metabolism: 'Robust metabolic fire (Tikshna Agni) requiring regular stimulation to prevent lethargy.',
    dietaryStrengths: ['High-quality proteins', 'Bitter greens', 'Warm digestive spices (Methi, Fennel)'],
    dietaryAvoid: ['Highly refined carbohydrates', 'Ice cold drinks', 'Excessive sweet dairy'],
    matchedProduct: 'Herbal Fasting Powder & Metabolic Supplement',
    matchedProductId: 'p1',
    summary: 'O+ blood profiles naturally support a robust metabolic rate, but are prone to Kapha-driven stagnation when inactive. Bitters like Jamun and Giloy provide essential cellular stimulation.'
  },
  'O-': {
    group: 'O-',
    dosha: 'Kapha Balancing',
    metabolism: 'Moderate metabolic fire (Manda Agni) prone to moisture accumulation and water-retention.',
    dietaryStrengths: ['Dry heating herbs (Guggulu, Ginger)', 'Leafy green salads', 'Spiced roasted seeds'],
    dietaryAvoid: ['Cold dairy products', 'Heavy processed fats', 'Excessive sodium/salt'],
    matchedProduct: 'Herbal Fasting Powder (Autophagy support)',
    matchedProductId: 'p3',
    summary: 'O- profiles benefit enormously from caloric restriction and intermittent fasting windows, utilizing fenugreek galactomannans to slow postprandial glucose assimilation.'
  },
  'A+': {
    group: 'A+',
    dosha: 'Vata-Pitta Soothing',
    metabolism: 'Sensitive metabolic balance (Vishama Agni) highly susceptible to mental tension and cortisol spikes.',
    dietaryStrengths: ['Light warm soups', 'Easily digestible pulses', 'Adaptogens (Ashwagandha, Amla)'],
    dietaryAvoid: ['Heavy red meats', 'Extremely spicy nightshades', 'Raw cold vegetables'],
    matchedProduct: 'AJAVEDA Foundational Wellness Kit',
    matchedProductId: 'p2',
    summary: 'A+ profiles excel under stress-reduced, highly grounded adaptogenic protocols. Stabilizing nervous tension prevents gut-metabolic axis flareups.'
  },
  'A-': {
    group: 'A-',
    dosha: 'Vata Soothing',
    metabolism: 'Variable and delicate metabolic fire (Vishama Agni) easily extinguished by stress or cold climates.',
    dietaryStrengths: ['Cooked whole grains', 'Nourishing sesame oil', 'Warming carminatives (Fennel, Cardamom)'],
    dietaryAvoid: ['Dry carbonated beverages', 'Raw cold salads', 'Excessive caffeine'],
    matchedProduct: 'Herbal Joint Pain Relief Oil (Vata soothing)',
    matchedProductId: 'p5',
    summary: 'A- blood groups are highly sensitive to Vata dryness, coldness, and joint stiffness. Warm herbal oil massages provide deep skeletal restoration.'
  },
  'B+': {
    group: 'B+',
    dosha: 'Pitta Balancing',
    metabolism: 'Active, high-heat metabolism (Tikshna Agni) prone to acidic inflammation and hyper-acidity.',
    dietaryStrengths: ['Cooling herbs (Neem, Triphala)', 'Sweet organic fruits', 'Clean botanical extracts'],
    dietaryAvoid: ['Fried spicy street food', 'Strong vinegars/pickles', 'Fermented alcohol'],
    matchedProduct: 'Herbal Diabetes Reversal Supplement (B+ specialized)',
    matchedProductId: 'p1',
    summary: 'B+ profiles possess powerful internal heat (Agni). If misdirected, this triggers liver and pancreatic inflammation. Standardized cooling bitters restore glycemic harmony.'
  },
  'B-': {
    group: 'B-',
    dosha: 'Pitta-Vata Balancing',
    metabolism: 'Variable high-heat metabolism prone to sudden fluctuations in glucose and low digestive lubrication.',
    dietaryStrengths: ['Hydrating melons', 'Mild cooling herbs (Amla)', 'Muted digestive seeds (Coriander)'],
    dietaryAvoid: ['Hot chilies', 'Heavy dry nuts', 'Highly sour citrus fruits'],
    matchedProduct: 'Herbal Constipation Medicine (Agni igniter)',
    matchedProductId: 'p4',
    summary: 'B- profiles experience metabolic shifts that dry out the colon pathways. Stimulant-free hydration and lubricating Haritaki extracts restore gut transit.'
  },
  'AB+': {
    group: 'AB+',
    dosha: 'Tridoshic (Vata-Pitta-Kapha Balancing)',
    metabolism: 'Complex, fluctuating metabolic baseline that requires delicate daily structural routines (Dinacharya).',
    dietaryStrengths: ['Warm cooked vegetables', 'Standardized multi-herb tonics', 'Mild herbal teas'],
    dietaryAvoid: ['Raw unpasteurized foods', 'Deep fried proteins', 'Excessive synthetic sugar'],
    matchedProduct: 'Diabetes Reversal Supplement & Wellness Kit',
    matchedProductId: 'p1',
    summary: 'AB+ represents a highly complex cellular footprint. We recommend balancing all three doshas simultaneously with peer-reviewed research-inspired multi-herb extracts.'
  },
  'AB-': {
    group: 'AB-',
    dosha: 'Tridoshic Vata-Pitta Balancing',
    metabolism: 'Delicate systemic balance easily disturbed by environmental allergens, toxic load, or medication side effects.',
    dietaryStrengths: ['Steam-cooked organic roots', 'Standardized Triphala extracts', 'Mild alkaline grains'],
    dietaryAvoid: ['Preservative-rich meals', 'Strong synthetics', 'Heavy ice creams'],
    matchedProduct: 'AJAVEDA Complete Wellness Stack',
    matchedProductId: 'p2',
    summary: 'AB- profiles require meticulous cellular shielding from heavy-metals and chemical solvents, benefiting from ICP-MS tested, standardized clean extractions.'
  }
};

export const BloodGroupMatch = () => {
  const [selectedGroup, setSelectedGroup] = useState<string>('O+');
  const profile = BLOOD_PROFILES[selectedGroup];

  return (
    <section className={styles.section} id="blood-match">
      <div className="container">
        
        <div className={styles.header}>
          <span className={styles.eyebrow}>Precision Bioscience</span>
          <h2 className={styles.sectionTitle}>Your Blood Type. Your Perfect Match.</h2>
          <p className={styles.sectionSubtitle}>
            Traditional Ayurvedic scriptures suggest that physical constitution (Prakriti) correlates directly with systemic fluids. AJAVEDA bridges this with modern blood group biology to personalize your botanical wellness support.
          </p>
        </div>

        <div className={styles.grid}>
          {/* Left: Interactive Button Grid */}
          <div className={styles.buttonsColumn}>
            <h3 className={styles.colTitle}>Select Your Blood Group</h3>
            <div className={styles.selectorGrid}>
              {Object.keys(BLOOD_PROFILES).map((group) => (
                <button
                  key={group}
                  onClick={() => setSelectedGroup(group)}
                  className={`${styles.groupBtn} ${selectedGroup === group ? styles.btnActive : ''}`}
                >
                  <Activity size={14} className={styles.pulseIcon} />
                  <span>{group}</span>
                </button>
              ))}
            </div>
            
            <div className={styles.infoCard}>
              <HelpCircle size={18} className="text-gold" style={{ color: 'var(--color-gold-accent)', flexShrink: 0 }} />
              <p>
                Don't know your blood group? Select the one that matches your dominant metabolic trait or take our free <strong>Wellness Assessment</strong> to let our algorithm analyze it for you.
              </p>
            </div>
          </div>

          {/* Right: Dynamic Profile Card */}
          <div className={styles.profileColumn}>
            <div className={styles.profileCard}>
              <div className={styles.cardHeader}>
                <div className={styles.groupCircle}>
                  <span>{profile.group}</span>
                </div>
                <div>
                  <span className={styles.doshaEyebrow}>{profile.dosha}</span>
                  <h3 className={styles.profileTitle}>Blood Group {profile.group} Profile</h3>
                </div>
              </div>

              <p className={styles.summaryText}>{profile.summary}</p>

              <div className={styles.detailRow}>
                <h4 className={styles.detailTitle}>Metabolic Fire (Agni)</h4>
                <p className={styles.detailValue}>{profile.metabolism}</p>
              </div>

              <div className={styles.dietGrid}>
                <div className={styles.dietBox}>
                  <h5 className={styles.dietBoxTitle} style={{ color: 'var(--color-accent-green)' }}>
                    <Check size={14} /> <span>Emphasize Foods</span>
                  </h5>
                  <ul>
                    {profile.dietaryStrengths.map((item, i) => <li key={i}>{item}</li>)}
                  </ul>
                </div>
                
                <div className={styles.dietBox}>
                  <h5 className={styles.dietBoxTitle} style={{ color: '#c94c4c' }}>
                    <ShieldAlert size={14} /> <span>Limit or Avoid</span>
                  </h5>
                  <ul>
                    {profile.dietaryAvoid.map((item, i) => <li key={i}>{item}</li>)}
                  </ul>
                </div>
              </div>

              <div className={styles.cardFooter}>
                <div className={styles.matchBlock}>
                  <span className={styles.matchEyebrow}>Synergistic Match</span>
                  <span className={styles.matchValue}>{profile.matchedProduct}</span>
                </div>
                <Link href={`/products/${profile.matchedProductId}`}>
                  <button className={styles.ctaBtn}>
                    <span>View Product Match</span>
                    <ArrowRight size={14} />
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
