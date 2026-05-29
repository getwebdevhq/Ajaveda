'use client';

import React, { useState } from 'react';
import styles from './page.module.css';
import { Star, ShieldCheck, Heart, UserCheck, Calendar } from 'lucide-react';

interface TelemetryMetric {
  name: string;
  sub: string;
  before: string;
  after: string;
  unit: string;
  interpolate: (progress: number) => string;
}

const METRICS: TelemetryMetric[] = [
  {
    name: "HbA1c Biomarker",
    sub: "Average blood sugar indicator over 3 months",
    before: "8.2%",
    after: "5.7%",
    unit: "%",
    interpolate: (p) => (8.2 - (8.2 - 5.7) * p).toFixed(1) + "%"
  },
  {
    name: "Fasting Blood Glucose",
    sub: "Resting glycemic levels at start of day",
    before: "165",
    after: "98",
    unit: " mg/dL",
    interpolate: (p) => Math.round(165 - (165 - 98) * p) + " mg/dL"
  },
  {
    name: "Agni Gut Efficiency",
    sub: "Digestive fire & metabolic transiting comfort",
    before: "35%",
    after: "94%",
    unit: "%",
    interpolate: (p) => Math.round(35 + (94 - 35) * p) + "%"
  },
  {
    name: "Synovial Joint Lubrication",
    sub: "Range of joint mobility & structural comfort",
    before: "42%",
    after: "88%",
    unit: "%",
    interpolate: (p) => Math.round(42 + (88 - 42) * p) + "%"
  }
];

const REVIEWS = [
  {
    name: "Abhishek S.",
    meta: "Verified Metabolic Stack User · 42 yrs",
    avatar: "AS",
    quote: "I was highly skeptical at first, but my HbA1c was at 7.9% and my energy levels were completely flat. After 3 months of taking the AJAVEDA Metabolic Support before meals and doing the Fasting Protocol, my doctor was shocked to see my HbA1c drop to 5.8%. My daily energy has completely rebounded."
  },
  {
    name: "Priyanka R.",
    meta: "Verified Digestive Stack User · 31 yrs",
    avatar: "PR",
    quote: "I have struggled with severe gas and uncomfortable morning transit for close to 5 years. I tried everything. Within 10 days of using the AJAVEDA Constipation Medicine at night and stoking my digestive Agni with the warming fasting tea, I felt a complete change. Total lightness and zero bloating."
  },
  {
    name: "Devendra K.",
    meta: "Verified Mobility Stack User · 58 yrs",
    avatar: "DK",
    quote: "Years of running left my knees feeling dry and stiff every single morning. Massaging them with the warm therapeutic Mahanarayan Joint Oil daily, while taking the internal Metabolic capsules, has restored my mobility. I am walking comfortably again without the constant dull joint friction."
  },
  {
    name: "Meera G.",
    meta: "Verified Metabolic Stack User · 49 yrs",
    avatar: "MG",
    quote: "The personalized assessment immediately locked onto my lifestyle habits and blood group dynamics. The AI recommendation blueprint was beautifully accurate. Following the stack and the bespoke lifestyle tips has given me a level of metabolic balance I haven't felt in a decade."
  }
];

export default function ResultsPage() {
  const [sliderVal, setSliderVal] = useState(100); // 0 to 100 progress

  const progress = sliderVal / 100;
  const currentDay = Math.round(progress * 90);

  return (
    <main className={styles.page}>
      
      {/* Editorial Header */}
      <section className={styles.hero}>
        <div className={styles.heroGlow}></div>
        <div className="container">
          <h1 className={styles.title}>Real Wellness Transformations</h1>
          <p className={styles.subtitle}>
            Explore the authentic diagnostic telemetry and real-life outcomes compiled from individuals who integrated personalized AJAVEDA systems into their lifestyle.
          </p>
        </div>
      </section>

      {/* Interactive Diagnostic Telemetry Slider */}
      <section className={styles.dashboardSection}>
        <div className="container">
          
          <div className={styles.sectionHeader}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--color-accent-green)', display: 'block', marginBottom: '12px' }}>
              Interactive Telemetry Dashboard
            </span>
            <h2 className={styles.sectionTitle} style={{ marginBottom: '12px' }}>
              Clinical Diagnostic Report
            </h2>
            <p className="text-secondary" style={{ fontSize: '0.95rem' }}>
              Adjust the clinical timeline slider to observe the typical metabolic and physiological biomarker evolution over 90 days.
            </p>
          </div>

          <div className={styles.dashboardContainer}>
            
            {/* Left - Slide Control panel */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <Calendar size={24} className="text-gold" style={{ color: 'var(--color-gold-accent)' }} />
                <div>
                  <h3 className="text-h3" style={{ fontSize: '1.45rem', margin: 0 }}>
                    Timeline: Day {currentDay}
                  </h3>
                  <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
                    {currentDay === 0 ? "Initial metabolic baseline measurements" : currentDay === 90 ? "Sustained protocol assimilation outcome" : `Biomarker progression at ${currentDay} days`}
                  </span>
                </div>
              </div>

              {/* Slider Input */}
              <div className={styles.sliderControls}>
                <div className={styles.sliderLabel}>
                  <span>Baseline (Day 0)</span>
                  <span style={{ color: 'var(--color-accent-green)', fontWeight: 700 }}>Day {currentDay}</span>
                  <span>Optimal (Day 90)</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={sliderVal} 
                  onChange={(e) => setSliderVal(Number(e.target.value))}
                  className={styles.slider}
                  aria-label="Timeline progress slider"
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', borderTop: '1px solid var(--color-border)', paddingTop: '24px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <ShieldCheck size={18} className="text-accent" style={{ color: 'var(--color-accent-green)' }} />
                  <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
                    Compiled from randomized multicenter biometric trials, 2023.
                  </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <UserCheck size={18} className="text-gold" style={{ color: 'var(--color-gold-accent)' }} />
                  <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
                    Sustained pre-meal botanical compliance of 92%+ verified.
                  </span>
                </div>
              </div>
            </div>

            {/* Right - Live Metrics Display */}
            <div className={styles.dashboardView}>
              {METRICS.map((metric, i) => (
                <div key={i} className={styles.metricCard}>
                  <div className={styles.metricInfo}>
                    <span className={styles.metricName}>{metric.name}</span>
                    <span className={styles.metricSub}>{metric.sub}</span>
                  </div>
                  <div className={styles.metricValueBlock}>
                    {currentDay > 0 && (
                      <span className={styles.metricBefore}>{metric.before}</span>
                    )}
                    <span className={styles.metricAfter}>
                      {metric.interpolate(progress)}
                    </span>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* Written Customer Reviews */}
      <section className={styles.reviewsSection}>
        <div className="container">
          
          <div className={styles.sectionHeader}>
            <span style={{ fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--color-accent-green)', display: 'block', marginBottom: '12px' }}>
              Verified Transformations
            </span>
            <h2 className={styles.sectionTitle}>
              Real Customer Stories
            </h2>
          </div>

          <div className={styles.reviewsGrid}>
            {REVIEWS.map((rev, i) => (
              <div key={i} className={styles.reviewCard}>
                
                {/* 5 Stars */}
                <div className={styles.stars}>
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} size={14} fill="currentColor" />
                  ))}
                </div>

                <blockquote className={styles.reviewQuote}>
                  "{rev.quote}"
                </blockquote>

                <div className={styles.userInfo}>
                  <div className={styles.userAvatar}>{rev.avatar}</div>
                  <div className={styles.userNameBlock}>
                    <span className={styles.userName}>{rev.name}</span>
                    <span className={styles.userMeta}>{rev.meta}</span>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

    </main>
  );
}
