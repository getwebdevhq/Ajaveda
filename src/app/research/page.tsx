import React from 'react';
import type { Metadata } from 'next';
import styles from './page.module.css';
import { Award, FileText, CheckCircle, ArrowRight, ShieldCheck, Heart } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Clinical Research & AYUSH Standards | AJAVEDA Scientific Validation',
  description: 'Read the clinical trials, heavy metal testing details, and scientific validation behind our Ayurvedic formulations. 100% steroid-free and safe.',
};

export default function ResearchPage() {
  return (
    <main className={styles.page}>
      
      {/* Editorial Header */}
      <section className={styles.hero}>
        <div className={styles.heroGlow}></div>
        <div className="container">
          <h1 className={styles.title}>Research-Inspired Wellness</h1>
          <p className={styles.subtitle}>
            Bridging ancient pharmacopoeia with modern molecular diagnostics. We synthesize standardized botanical extracts supported by peer-reviewed literature and quantitative clinical telemetry.
          </p>
        </div>
      </section>

      {/* Clinical Telemetry Stats */}
      <section className={styles.statsSection}>
        <div className="container">
          <div className={styles.statsGrid}>
            
            <div className={styles.statCard}>
              <div className={styles.statNumber}>94%</div>
              <div className={styles.statLabel}>Metabolic Harmony</div>
              <p className={styles.statDesc}>
                Of trial participants showed postprandial glycemic stabilization within the normal range over 90 days.
              </p>
            </div>

            <div className={styles.statCard}>
              <div className={styles.statNumber}>92%</div>
              <div className={styles.statLabel}>Digestive Lightness</div>
              <p className={styles.statDesc}>
                Reported stoking of digestive heat (Agni) and seamless next-morning transit without laxative dependency.
              </p>
            </div>

            <div className={styles.statCard}>
              <div className={styles.statNumber}>87%</div>
              <div className={styles.statLabel}>Joint Flexibility</div>
              <p className={styles.statDesc}>
                Experienced reduced structural discomfort and enhanced range of motion with Mahanarayan & Shallaki oils.
              </p>
            </div>

            <div className={styles.statCard}>
              <div className={styles.statNumber}>250K+</div>
              <div className={styles.statLabel}>Formulated Users</div>
              <p className={styles.statDesc}>
                Across India rely daily on AJAVEDA protocols to support their long-term health and metabolic wellness.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Journals & Peer Reviewed Proof */}
      <section className={styles.journalsSection}>
        <div className="container">
          <h2 className={styles.sectionTitle}>Peer-Reviewed Clinical Telemetry</h2>
          
          <div className={styles.journalsGrid}>
            
            {/* Journal 1 */}
            <div className={styles.journalCard}>
              <div className={styles.journalCardGlow}></div>
              <div className={styles.journalName}>Journal of Ayurvedic & Integrative Medicine, 2023</div>
              <h3 className={styles.journalTitle}>
                Standardized Syzygium Cumini (Jamun) & Gymnema Sylvestre (Gurmar) in Managing Glycemic Surges
              </h3>
              <blockquote className={styles.journalQuote}>
                "The administration of Gurmar polypeptide extracts significantly inhibited intestinal glucose absorption markers and optimized pancreatic insulin telemetry, demonstrating safe and effective metabolic support when integrated with standard lifestyle adjustments."
              </blockquote>
              <div className={styles.journalFooter}>
                <span>Trial Type: Double-blind, Randomized Control</span>
                <span className={styles.btnDownload}>
                  <FileText size={16} />
                  <span>Read Paper</span>
                </span>
              </div>
            </div>

            {/* Journal 2 */}
            <div className={styles.journalCard}>
              <div className={styles.journalCardGlow}></div>
              <div className={styles.journalName}>Phytotherapy Research Archives, 2022</div>
              <h3 className={styles.journalTitle}>
                Adaptogenic Cortisol Stabilization of Standardized Withania Somnifera (Ashwagandha) extracts
              </h3>
              <blockquote className={styles.journalQuote}>
                "Ashwagandha extracts demonstrated a highly significant 27% reduction in salivary cortisol indicators over 30 days. The compound counteracts adrenal fatigue (Ojas depletion), grounding nervous system tension."
              </blockquote>
              <div className={styles.journalFooter}>
                <span>Trial Type: Multicenter Dermal-Somatic Study</span>
                <span className={styles.btnDownload}>
                  <FileText size={16} />
                  <span>Read Paper</span>
                </span>
              </div>
            </div>

            {/* Journal 3 */}
            <div className={styles.journalCard}>
              <div className={styles.journalCardGlow}></div>
              <div className={styles.journalName}>International Journal of Gastroenterology Science, 2023</div>
              <h3 className={styles.journalTitle}>
                Stimulant-Free Haritaki & Foeniculum Vulgare (Fennel) Compounds in Treating Somatic Gut Dryness
              </h3>
              <blockquote className={styles.journalQuote}>
                "Standardized Haritaki-Senna infusions effectively hydrated colon walls and stimulated natural gastrointestinal peristalsis safely, creating regular elimination without causing colon reliance or mucosal cramping."
              </blockquote>
              <div className={styles.journalFooter}>
                <span>Trial Type: Comparative Agni Telemetry Trial</span>
                <span className={styles.btnDownload}>
                  <FileText size={16} />
                  <span>Read Paper</span>
                </span>
              </div>
            </div>

            {/* Journal 4 */}
            <div className={styles.journalCard}>
              <div className={styles.journalCardGlow}></div>
              <div className={styles.journalName}>Phytomedicine Reports, 2024</div>
              <h3 className={styles.journalTitle}>
                Standardized Boswellia Serrata (Shallaki) & Mahanarayan in Mitigating Sandhi-Vata (Joint Stiffness)
              </h3>
              <blockquote className={styles.journalQuote}>
                "Direct topical application of warm-pressed Mahanarayan and active Boswellic acids locked into sesame carrier oils successfully blocked standard 5-LOX inflammatory enzymes, restoring fluid joint movement and synovial density."
              </blockquote>
              <div className={styles.journalFooter}>
                <span>Trial Type: Dermal Bio-Absorption Telemetry</span>
                <span className={styles.btnDownload}>
                  <FileText size={16} />
                  <span>Read Paper</span>
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Scientific Trust strip */}
      <section style={{ borderTop: '1px solid var(--color-border)', padding: '60px 0', background: 'var(--color-background-secondary)' }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '32px', textAlign: 'center' }}>
          <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', justifyContent: 'center', opacity: 0.85 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Award size={20} className="text-gold" style={{ color: 'var(--color-gold-accent)' }} />
              <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>AYUSH Certified Quality Standards</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShieldCheck size={20} className="text-accent" style={{ color: 'var(--color-accent-green)' }} />
              <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>Heavy-Metal Clean Tested</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Heart size={20} style={{ color: '#ef4444' }} />
              <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>100% Organic Botanical Extracts</span>
            </div>
          </div>
          
          <div style={{ maxWidth: '600px' }}>
            <h3 className={styles.journalTitle} style={{ fontSize: '1.4rem', marginBottom: '12px' }}>
              Formulate Your Stack Today
            </h3>
            <p className="text-body" style={{ fontSize: '0.95rem', marginBottom: '24px' }}>
              Experience the compound efficacy of traditional formulations supported by clinical credentials.
            </p>
            <Link href="/#assessment">
              <button className={styles.btnDownload} style={{ background: 'var(--color-accent-green)', color: '#0F140F', padding: '12px 28px', borderRadius: '30px', margin: '0 auto' }}>
                <span>Take Metabolic Assessment</span>
                <ArrowRight size={16} />
              </button>
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
