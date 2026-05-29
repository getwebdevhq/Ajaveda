'use client';

import React from 'react';
import { useStore } from '@/store/useStore';
import { PRODUCTS_DB } from '@/store/products';
import styles from './page.module.css';
import { ArrowRight, Sparkles, Check, Heart, ShieldAlert, Award } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const STACK_DETAILS: Record<string, {
  name: string;
  originalPrice: number;
  bundlePrice: number;
  savings: number;
  description: string;
  badge: string;
  productIds: string[];
}> = {
  'Metabolic Wellness Stack': {
    name: 'Metabolic Wellness Stack',
    originalPrice: 5298,
    bundlePrice: 4499,
    savings: 799,
    description: 'Our signature protocol for Kapha-dominant profiles designed to promote healthy postprandial glucose metabolism, optimize cellular sensitivity, and sustain daily physical energy.',
    badge: 'Most Recommended',
    productIds: ['p1', 'p3', 'p2']
  },
  'Digestive Wellness Stack': {
    name: 'Digestive Wellness Stack',
    originalPrice: 3998,
    bundlePrice: 3499,
    savings: 499,
    description: 'A soothing protocol designed to cleanse metabolic impurities (Ama), stoke your core digestive heat (Agni), and restore seamless gut transit and lightness.',
    badge: 'Highly Effective',
    productIds: ['p4', 'p3']
  },
  'Mobility Recovery Stack': {
    name: 'Mobility Recovery Stack',
    originalPrice: 4998,
    bundlePrice: 4299,
    savings: 699,
    description: 'A traditional warming protocol for Vata-dominant joints. Designed to alleviate skeletal friction, support joint lubrication, and soothe structural discomfort locally and systemically.',
    badge: 'Structural Comfort',
    productIds: ['p5', 'p1']
  }
};

const IMAGE_MAP: Record<string, string> = {
  p1: '/diabetes_reversal.jpg',
  p2: '/wellness_kit.jpg',
  p3: '/product_bottle.png',
  p4: '/constipation_supplement.jpg',
  p5: '/joint_pain_oil.jpg',
  p6: '/hair_oil_product.png'
};

export default function RecommendationPage() {
  const { answers, recommendation, addToCart, setCartOpen } = useStore();

  // Redirect or show direct access fallback if assessment is not taken
  if (!answers || !recommendation) {
    return (
      <main className={styles.page}>
        <section className={styles.emptyState}>
          <div className="container flex-center">
            <div className={styles.emptyContainer}>
              <Sparkles size={48} className="text-gold" style={{ color: 'var(--color-gold-accent)' }} />
              <h2 className={styles.title} style={{ fontSize: '2rem', margin: 0 }}>
                Unformulated Wellness Profile
              </h2>
              <p className="text-body" style={{ margin: 0 }}>
                You have not compiled your Ayurvedic metabolic biomarkers yet. Take our rapid wellness assessment to unlock your personalized formulation blueprint and curated product stacks.
              </p>
              <Link href="/#assessment" style={{ width: '100%' }}>
                <button className={styles.stackCta}>
                  <span>Start Free Assessment</span>
                  <ArrowRight size={16} />
                </button>
              </Link>
            </div>
          </div>
        </section>
      </main>
    );
  }

  // Get active stack details
  // Gracefully handle if recommendation stack name doesn't match exactly
  const stackKey = Object.keys(STACK_DETAILS).find(key => 
    recommendation.recommendedStackName.toLowerCase().includes(key.toLowerCase()) ||
    key.toLowerCase().includes(recommendation.recommendedStackName.toLowerCase())
  ) || 'Metabolic Wellness Stack';

  const stack = STACK_DETAILS[stackKey];

  const handleAddStack = () => {
    // Add all products in this stack to cart
    stack.productIds.forEach(id => {
      const prod = PRODUCTS_DB[id];
      if (prod) {
        const isP1 = prod.id === 'p1';
        const careTier = isP1 ? (recommendation.suggestedCareTier || 'Integrated Care (with medicine)') : undefined;
        const price = isP1 && careTier === 'Restorative Balance (no medicine)' ? 4500 : prod.price;
        const image = IMAGE_MAP[prod.id] || '/product_bottle.png';
        addToCart({
          id: prod.id,
          title: prod.title,
          price: price,
          positioning: prod.positioning,
          image: image,
          selectedBloodGroup: isP1 ? answers.bloodGroup : undefined,
          selectedCareTier: careTier
        });
      }
    });
    setCartOpen(true);
  };

  const handleAddSingleProduct = (id: string) => {
    const prod = PRODUCTS_DB[id];
    if (prod) {
      const isP1 = prod.id === 'p1';
      const careTier = isP1 ? (recommendation.suggestedCareTier || 'Integrated Care (with medicine)') : undefined;
      const price = isP1 && careTier === 'Restorative Balance (no medicine)' ? 4500 : prod.price;
      const image = IMAGE_MAP[prod.id] || '/product_bottle.png';
      addToCart({
        id: prod.id,
        title: prod.title,
        price: price,
        positioning: prod.positioning,
        image: image,
        selectedBloodGroup: isP1 ? answers.bloodGroup : undefined,
        selectedCareTier: careTier
      });
      setCartOpen(true);
    }
  };

  return (
    <main className={styles.page}>
      
      {/* Cinematic Hero */}
      <section className={styles.hero}>
        <div className={styles.heroGlow}></div>
        <div className="container">
          <div className={styles.header}>
            <div className={styles.badge}>
              <Sparkles size={12} style={{ marginRight: '6px' }} />
              AI Wellness Recommendation Engine
            </div>
            <h1 className={styles.title}>Your Ayurvedic Wellness Blueprint</h1>
            <p className={styles.subtitle}>
              Formulated specifically based on your focus of <strong>{answers.concern.join(', ')}</strong>, blood type <strong>{answers.bloodGroup}</strong>, and <strong>{answers.lifestyle.toLowerCase()}</strong> lifestyle.
            </p>
          </div>
        </div>
      </section>

      {/* Blueprint & Lifestyle Split */}
      <section style={{ paddingBottom: '80px' }}>
        <div className="container">
          <div className={styles.blueprintGrid}>
            
            {/* AI Report Card */}
            <div className={styles.blueprintCard}>
              <div className={styles.blueprintCardGlow}></div>
              <h2 className={styles.blueprintTitle}>Metabolic Analysis Summary</h2>
              <div className={styles.blueprintText}>
                {recommendation.blueprint.split('\n\n').map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Lifestyle & Routine Card */}
            <div className={styles.lifestyleCard}>
              <h2 className={styles.lifestyleTitle}>Bespoke Daily Routine</h2>
              <ul className={styles.tipsList}>
                {recommendation.lifestyleTips.map((tip, i) => (
                  <li key={i} className={styles.tipItem}>
                    {tip}
                  </li>
                ))}
              </ul>
              <div style={{ marginTop: '32px', display: 'flex', alignItems: 'center', gap: '12px', opacity: 0.8 }}>
                <Award size={20} className="text-gold" style={{ color: 'var(--color-gold-accent)' }} />
                <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
                  Certified Premium Ayurvedic Personalization System
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Stack Curated Bundle Showcase */}
      <section className={styles.stackSection}>
        <div className="container">
          
          <div className={styles.stackHeader}>
            <span className={styles.badge} style={{ borderColor: 'var(--color-border)', backgroundColor: 'transparent' }}>
              Your Core Protocol
            </span>
            <h2 className={styles.stackTitle}>Curated Wellness Stack</h2>
            <p className={styles.stackIntro}>
              A highly targeted combination of synergistic traditional formulations engineered to yield compound efficacy.
            </p>
          </div>

          {/* Bundle Spotlight Card */}
          <div className={styles.stackSummaryCard}>
            <div className={styles.stackMeta}>
              <span className={styles.stackBadge}>{stack.badge}</span>
              <h3 className={styles.stackName}>{stack.name}</h3>
              <p className={styles.stackDescription}>{stack.description}</p>
              
              <div style={{ display: 'flex', gap: '16px', marginTop: '24px', flexWrap: 'wrap' }}>
                {stack.productIds.map(id => (
                  <span key={id} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: 'var(--color-text-primary)' }}>
                    <Check size={14} className="text-accent" style={{ color: 'var(--color-accent-green)' }} />
                    {PRODUCTS_DB[id].title}
                  </span>
                ))}
              </div>
            </div>

            <div className={styles.stackPricingBlock}>
              <span className={styles.savingsTag}>Stack Savings Auto-Applied!</span>
              <div>
                <span className={styles.originalPrice}>₹{stack.originalPrice}</span>
                <span style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', marginLeft: '8px' }}>MSRP</span>
              </div>
              <div className={styles.bundlePrice}>₹{stack.bundlePrice}</div>
              <span style={{ fontSize: '0.85rem', color: 'var(--color-accent-green)', fontWeight: 600 }}>
                Save ₹{stack.savings} + Complimentary Delivery
              </span>
              
              <button onClick={handleAddStack} className={styles.stackCta}>
                <span>Add Complete Stack</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          {/* Individual Products List */}
          <h3 className={styles.stackTitle} style={{ fontSize: '1.75rem', marginBottom: '32px', textAlign: 'center' }}>
            Products Included In Your Stack
          </h3>
          
          <div className={styles.productsGrid}>
            {stack.productIds.map(id => {
              const prod = PRODUCTS_DB[id];
              return (
                <div key={id} className={styles.productCard}>
                  <div className={styles.prodImageWrapper}>
                    <img 
                      src={IMAGE_MAP[id] || '/product_bottle.png'} 
                      alt={prod.title} 
                      className={styles.prodImage}
                    />
                  </div>
                  
                  <span className={styles.prodCategory}>{prod.positioning}</span>
                  <h4 className={styles.prodName}>
                    {prod.title} {prod.size && <span style={{ fontSize: '0.8rem', fontWeight: 400, opacity: 0.7 }}>({prod.size})</span>}
                  </h4>
                  <p className={styles.prodDesc}>{prod.description}</p>
                  
                  <div style={{ marginBottom: '20px' }}>
                    <div className={styles.benefitTag}>
                      <Heart size={12} style={{ color: 'var(--color-accent-green)' }} />
                      <span>{prod.benefits[0]?.title || 'Sustained Glycemic Harmony'}</span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '24px' }}>
                    {prod.ingredients.map(ing => (
                      <span key={ing.name} style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', border: '1px solid var(--color-border)', padding: '4px 10px', borderRadius: '12px' }}>
                        {ing.name}
                      </span>
                    ))}
                  </div>

                  <div className={styles.prodFooter}>
                    <span className={styles.prodPrice}>₹{prod.price}</span>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <Link href={`/products/${id}`}>
                        <button className={styles.prodCta} style={{ background: 'transparent' }}>
                          Explore
                        </button>
                      </Link>
                      <button onClick={() => handleAddSingleProduct(id)} className={styles.prodCta}>
                        Add to Stack
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Compliance Disclaimer Footer */}
      <section className={styles.disclaimerRow}>
        <div className="container" style={{ maxWidth: '800px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
          <ShieldAlert size={20} style={{ color: 'var(--color-gold-accent)', opacity: 0.8 }} />
          <p>
            * These statements have not been evaluated by AYUSH or the FDA. These products are intended to support general metabolic wellness and physiological harmony and are not intended to diagnose, treat, prevent, or cure any disease. Individual responses may vary. Consult an Ayurvedic expert or physician prior to embarking on a new dietary protocol.
          </p>
        </div>
      </section>

    </main>
  );
}
