'use client';

import React, { use, useState } from 'react';
import { useStore } from '@/store/useStore';
import { PRODUCTS_DB } from '@/store/products';
import styles from './page.module.css';
import { ArrowLeft, Plus, Minus, Heart, Shield, Award, HelpCircle, FileText, ArrowRight, Check, ShieldAlert, Sparkles } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const IMAGE_MAP: Record<string, string> = {
  p1: '/diabetes_reversal.jpg',
  p2: '/wellness_kit.jpg',
  p3: '/product_bottle.png',
  p4: '/constipation_supplement.jpg',
  p5: '/joint_pain_oil.jpg',
  p6: '/hair_oil_product.png',
};

interface ProductVariation {
  name: string;
  desc: string;
  priceModifier: number;
  sizeLabel: string;
}

const PRODUCT_VARIATIONS: Record<string, ProductVariation[]> = {
  p1: [
    { name: 'Standard Protocol', desc: 'Single master formulation bottle optimized for individual metabolic balance.', priceModifier: 2499, sizeLabel: '1000 ML' },
    { name: 'Double Reversal Pack', desc: 'Twin formulation bottles for uninterrupted 60-day glycemic support (Save 10%).', priceModifier: 4499, sizeLabel: '2 x 1000 ML' },
    { name: 'Sovereign Family Protocol', desc: 'Triple bottles providing extensive 90-day metabolic shielding (Save 15%).', priceModifier: 6370, sizeLabel: '3 x 1000 ML' }
  ],
  p2: [
    { name: 'Starter Kit', desc: 'Foundational Triphala and Ashwagandha capsules to stoke core Agni.', priceModifier: 300, sizeLabel: 'Starter Pack' },
    { name: 'Double Grounding Pack', desc: 'Twin adaptogenic sets for sustained somatic grounding across 60 days.', priceModifier: 540, sizeLabel: 'Double Pack' }
  ],
  p3: [
    { name: 'Autophagy Standard', desc: 'Single canister of soluble galactomannans for intermittent fasting support.', priceModifier: 2499, sizeLabel: '200GM' },
    { name: 'Dual Cellular Cleanse', desc: 'Two canisters for complete cellular rejuvenation during fasting windows.', priceModifier: 4499, sizeLabel: '2 x 200GM' }
  ],
  p4: [
    { name: 'Standard Bowel Evacuation', desc: 'Single non-habit-forming colon cleansing compound for overnight Ama expulsion.', priceModifier: 1499, sizeLabel: '330gm' },
    { name: 'Double Agni Prime Pack', desc: 'Two jars supporting consistent peristaltic bowel rhythm across 90 days.', priceModifier: 2699, sizeLabel: '2 x 330gm' }
  ],
  p5: [
    { name: 'Synovial Standard', desc: 'Single warm-pressed sesame oil infusion for local joint comfort.', priceModifier: 2499, sizeLabel: '330 ML' },
    { name: 'Double Joint Relief Pack', desc: 'Twin restorer oil bottles for extended synovial lubrication.', priceModifier: 4499, sizeLabel: '2 x 330 ML' }
  ],
  p6: [
    { name: 'Deep Hair Revival Standard', desc: 'Single cold-pressed dropper bottle of Bhringraj-infused scalp therapy.', priceModifier: 1299, sizeLabel: '100 ML' },
    { name: 'Deep Hair Revival Double Pack', desc: 'Twin dropper bottles supporting complete follicle rejuvenation (Save 10%).', priceModifier: 2338, sizeLabel: '2 x 100 ML' },
    { name: 'Kesha Shirotvak Family Protocol', desc: 'Triple droppers for comprehensive long-term scalp nourishment (Save 15%).', priceModifier: 3312, sizeLabel: '3 x 100 ML' }
  ]
};

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const id = resolvedParams.id;
  const product = PRODUCTS_DB[id];

  const { addToCart, setCartOpen, answers } = useStore();
  const [quantity, setQuantity] = useState(1);

  // States for variations
  const variations = PRODUCT_VARIATIONS[id] || [];
  const [selectedVarIndex, setSelectedVarIndex] = useState(0);
  const activeVariation = variations[selectedVarIndex];

  // States for variants (only relevant for p1)
  const [selectedBloodGroup, setSelectedBloodGroup] = useState<string>(answers?.bloodGroup || 'A+');
  const [selectedCareTier, setSelectedCareTier] = useState<string>('Integrated Care (with medicine)');

  if (!product) {
    return (
      <main className={styles.page}>
        <section className={styles.errorState}>
          <div className="container" style={{ textAlign: 'center' }}>
            <h2 className={styles.title} style={{ marginBottom: '24px' }}>Product Not Found</h2>
            <p className="text-secondary" style={{ marginBottom: '32px' }}>
              The premium Ayurvedic formulation you are seeking does not exist or has been archived.
            </p>
            <Link href="/collection">
              <button className={styles.btnPrimary} style={{ maxWidth: '280px' }}>
                Return to Collections
              </button>
            </Link>
          </div>
        </section>
      </main>
    );
  }

  const isP1 = product.id === 'p1';

  // Calculate current price dynamically based on chosen variation and care protocol
  const currentPrice = activeVariation 
    ? (isP1 && selectedCareTier === 'Restorative Balance (no medicine)' ? activeVariation.priceModifier + 2000 : activeVariation.priceModifier)
    : product.price;

  const handleAdd = () => {
    const image = IMAGE_MAP[product.id] || '/product_bottle.png';
    addToCart({
      id: product.id,
      title: product.title,
      price: currentPrice,
      positioning: product.category,
      image: image,
      selectedBloodGroup: isP1 ? selectedBloodGroup : undefined,
      selectedCareTier: isP1 
        ? `${selectedCareTier} (${activeVariation?.name || 'Standard'})`
        : (activeVariation ? activeVariation.name : undefined),
      quantity: quantity
    });
    setCartOpen(true);
  };

  const handleAddStack = () => {
    product.pairingStackProducts.forEach(prodId => {
      const p = PRODUCTS_DB[prodId];
      if (p) {
        const isProductP1 = p.id === 'p1';
        const image = IMAGE_MAP[p.id] || '/product_bottle.png';
        addToCart({
          id: p.id,
          title: p.title,
          price: isProductP1 && selectedCareTier === 'Restorative Balance (no medicine)' ? 4500 : p.price,
          positioning: p.category,
          image: image,
          selectedBloodGroup: isProductP1 ? selectedBloodGroup : undefined,
          selectedCareTier: isProductP1 ? selectedCareTier : undefined
        });
      }
    });
    setCartOpen(true);
  };

  return (
    <main className={styles.page}>
      
      {/* Product Hero */}
      <section className={styles.hero}>
        <div className="container">
          
          <Link href="/collection" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--color-text-secondary)', marginBottom: '32px', fontSize: '0.9rem' }}>
            <ArrowLeft size={16} />
            <span>Back to Sovereign Catalog</span>
          </Link>

          <div className={styles.grid}>
            
            {/* Left - Luxury product render panel */}
            <div className={styles.visualWrapper}>
              <div className={styles.visualGlow}></div>
              <Image 
                src={IMAGE_MAP[product.id] || '/product_bottle.png'} 
                alt={product.title} 
                width={280} 
                height={280}
                className={styles.productImage}
                priority
              />
            </div>

            {/* Right - Product detailed information */}
            <div className={styles.details}>
              <span className={styles.categoryBadge}>{product.category}</span>
              <h1 className={styles.title}>
                {product.title} {activeVariation && <span style={{ fontSize: '1.2rem', fontWeight: 400, opacity: 0.7 }}>({activeVariation.sizeLabel})</span>}
              </h1>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <span className={styles.price}>₹{currentPrice}</span>
                <span style={{ fontSize: '0.85rem', color: 'var(--color-accent-green)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Award size={14} />
                  AYUSH Certified Premium
                </span>
              </div>

              <div className={styles.trustBadges}>
                <span className={styles.badgePill}>Natural</span>
                <span className={styles.badgePill}>Chemical Free</span>
                <span className={styles.badgePill}>Certified</span>
                <span className={styles.badgePill}>Free shipping PAN India</span>
                <span className={styles.badgePill}>Hassle free returns</span>
              </div>

              <p className={styles.description}>{product.description}</p>

              {/* Universal Sovereign Variations Selector Widget */}
              {variations.length > 0 && (
                <div style={{ borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)', padding: '20px 0', margin: '20px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <h4 style={{ fontSize: '0.825rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-secondary)', marginBottom: '4px', fontWeight: 600 }}>
                    Select Formulation Pack Option
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {variations.map((v, idx) => (
                      <div
                        key={v.name}
                        onClick={() => setSelectedVarIndex(idx)}
                        style={{
                          padding: '12px 16px',
                          border: '1px solid',
                          borderColor: selectedVarIndex === idx ? 'var(--color-accent-green)' : 'var(--color-border)',
                          backgroundColor: selectedVarIndex === idx ? 'rgba(95, 127, 69, 0.04)' : 'transparent',
                          borderRadius: '10px',
                          cursor: 'pointer',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          transition: 'all 0.2s ease',
                        }}
                      >
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', maxWidth: '75%' }}>
                          <span style={{ fontWeight: 600, fontSize: '0.925rem', color: selectedVarIndex === idx ? 'var(--color-accent-green)' : 'var(--color-text-primary)' }}>
                            {v.name} ({v.sizeLabel})
                          </span>
                          <span style={{ fontSize: '0.78rem', color: 'var(--color-text-secondary)', lineHeight: 1.35 }}>
                            {v.desc}
                          </span>
                        </div>
                        <span style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--color-text-primary)' }}>
                          ₹{isP1 && selectedCareTier === 'Restorative Balance (no medicine)' ? v.priceModifier + 2000 : v.priceModifier}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Conditionally Render Custom Variant Selectors for p1 (Diabetes Supplement) */}
              {isP1 && (
                <div style={{ borderBottom: '1px solid var(--color-border)', paddingBottom: '24px', marginBottom: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  
                  {/* Blood Group Option */}
                  <div>
                    <h4 style={{ fontSize: '0.825rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-secondary)', marginBottom: '10px', fontWeight: 600 }}>
                      1. Confirm Your Blood Group
                    </h4>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
                      {['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'].map((bg) => (
                        <button
                          key={bg}
                          onClick={() => setSelectedBloodGroup(bg)}
                          style={{
                            padding: '8px 12px',
                            border: '1px solid',
                            borderColor: selectedBloodGroup === bg ? 'var(--color-accent-green)' : 'var(--color-border)',
                            backgroundColor: selectedBloodGroup === bg ? 'rgba(74, 93, 51, 0.06)' : 'transparent',
                            color: selectedBloodGroup === bg ? 'var(--color-accent-green)' : 'var(--color-text-primary)',
                            borderRadius: '8px',
                            fontSize: '0.9rem',
                            fontWeight: selectedBloodGroup === bg ? '600' : '400',
                            cursor: 'pointer',
                            transition: 'all 0.2s ease',
                          }}
                        >
                          {bg}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Care Protocol Option */}
                  <div>
                    <h4 style={{ fontSize: '0.825rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-secondary)', marginBottom: '10px', fontWeight: 600 }}>
                      2. Confirm Care Protocol
                    </h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {[
                        { 
                          name: 'Integrated Care (with medicine)', 
                          desc: 'Recommended if currently taking prescribed diabetes medication. Combines systems safely.',
                          priceLabel: 'Standard Rate'
                        },
                        { 
                          name: 'Insulin Assist (for Insulin users)', 
                          desc: 'Optimized support structure specifically for active insulin consumers.',
                          priceLabel: 'Standard Rate'
                        },
                        { 
                          name: 'Restorative Balance (no medicine)', 
                          desc: 'Premium pure Ayurvedic protocol for blood sugar harmony without chemical therapeutics.',
                          priceLabel: '+ ₹2,000 Extraction Premium'
                        }
                      ].map((tier) => {
                        const isSelected = selectedCareTier === tier.name;
                        return (
                          <div
                            key={tier.name}
                            onClick={() => setSelectedCareTier(tier.name)}
                            style={{
                              padding: '12px 16px',
                              border: '1px solid',
                              borderColor: isSelected ? 'var(--color-gold-accent)' : 'var(--color-border)',
                              backgroundColor: isSelected ? 'rgba(166, 140, 72, 0.04)' : 'transparent',
                              borderRadius: '10px',
                              cursor: 'pointer',
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              transition: 'all 0.2s ease',
                            }}
                          >
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', maxWidth: '75%' }}>
                              <span style={{ fontWeight: 600, fontSize: '0.95rem', color: isSelected ? 'var(--color-gold-accent)' : 'var(--color-text-primary)' }}>
                                {tier.name}
                              </span>
                              <span style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', lineHeight: 1.3 }}>
                                {tier.desc}
                              </span>
                            </div>
                            <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                              <span style={{ fontWeight: 700, fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
                                {tier.priceLabel}
                              </span>
                              {isSelected && (
                                <span style={{ color: 'var(--color-gold-accent)', fontSize: '0.78rem', display: 'flex', alignItems: 'center', gap: '2px', alignSelf: 'flex-end' }}>
                                  <Check size={12} /> Active
                                </span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                </div>
              )}

              {/* Special Offer Banner */}
              <div className={styles.specialOfferBox}>
                <div className={styles.offerBadge}>
                  <Sparkles size={12} style={{ color: 'var(--color-gold-accent)' }} />
                  <span>Special Offer</span>
                </div>
                <div className={styles.offerText}>
                  <span className={styles.offerTitle}>Sale 5% Off</span>
                  <span className={styles.offerCodeRow}>
                    Use Code: <span className={styles.promoCode}>FIRST5</span>
                  </span>
                </div>
              </div>

              {/* Purchase Box */}
              <div className={styles.purchaseControls}>
                <div className={styles.qtyRow}>
                  <span className={styles.qtyLabel}>Protocol Strength:</span>
                  <div className={styles.quantitySelector}>
                    <button 
                      onClick={() => setQuantity(q => Math.max(1, q - 1))}
                      className={styles.qtyBtn}
                      aria-label="Decrease quantity"
                    >
                      <Minus size={14} />
                    </button>
                    <span className={styles.qtyVal}>{quantity}</span>
                    <button 
                      onClick={() => setQuantity(q => q + 1)}
                      className={styles.qtyBtn}
                      aria-label="Increase quantity"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                <div className={styles.btnGroup}>
                  <button onClick={handleAdd} className={styles.btnPrimary}>
                    Add to Cart
                  </button>
                  <button onClick={handleAdd} className={styles.btnOutline}>
                    Buy it now
                  </button>
                  <a
                    href={`https://wa.me/919999999999?text=Hi!%20I%27m%20interested%20in%27buying%20${encodeURIComponent(product.title)}%20(${activeVariation?.sizeLabel || product.size})%20for%20₹${currentPrice}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.whatsappBtn}
                  >
                    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                      <path d="M12.012 2c-5.506 0-9.988 4.482-9.988 9.988 0 1.758.459 3.473 1.332 4.984L2 22l5.166-1.355c1.459.797 3.102 1.219 4.846 1.219h.004c5.502 0 9.984-4.482 9.984-9.988 0-2.66-1.035-5.16-2.914-7.039A9.924 9.924 0 0 0 12.012 2zm5.797 13.918c-.246.695-1.43 1.277-1.961 1.348-.484.062-.977.297-3.086-.535-2.543-1.004-4.148-3.586-4.273-3.754-.125-.168-1.023-1.36-1.023-2.59 0-1.23.645-1.836.875-2.09.23-.254.504-.316.672-.316.168 0 .336.004.48.012.152.008.355-.062.559.426.207.496.711 1.734.773 1.86.063.125.106.273.02.445-.086.172-.133.277-.266.43-.133.156-.281.348-.402.469-.137.133-.281.277-.121.55.16.27.711 1.172 1.523 1.895.836.746 1.543.977 1.762 1.082.219.105.348.086.477-.063.129-.148.555-.648.703-.871.148-.223.297-.184.504-.106.207.078 1.316.621 1.543.734.227.113.379.168.434.262.055.094.055.547-.191 1.242z"/>
                    </svg>
                    <span>Buy On WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Trust & Certifications Footer Row */}
              <div className={styles.trustFooterRow}>
                <div className={styles.securityStrip}>
                  <div className={styles.securityItem}>
                    <span className={styles.bulletDot}></span>
                    <span>PAN INDIA DELIVER</span>
                  </div>
                  <div className={styles.securityItem}>
                    <span className={styles.bulletDot}></span>
                    <span>100% SECURE CHECKOUT</span>
                  </div>
                </div>

                <div className={styles.certifiedWithBox}>
                  <span className={styles.certifiedLabel}>Certified With</span>
                  <div className={styles.certifiedBadges}>
                    <span className={styles.certBadge}>AYUSH</span>
                    <span className={styles.certBadge}>GMP</span>
                    <span className={styles.certBadge}>ISO</span>
                    <span className={styles.certBadge}>100% Organic</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Editorial Storytelling Sections */}
      <section className={styles.sectionsContainer}>
        <div className="container">
          
          <div className={styles.sectionGrid}>
            
            {/* Core Benefits */}
            <div className={styles.sectionBlock}>
              <h2 className={styles.sectionTitle}>Physiological Action</h2>
              <ul className={styles.benefitsList}>
                {product.benefits.map((benefit, i) => (
                  <li key={i} className={styles.benefitItem}>
                    <div className={styles.benefitIcon}>
                      <Heart size={18} strokeWidth={1.5} />
                    </div>
                    <h3 className={styles.benefitItemTitle}>{benefit.title}</h3>
                    <p>{benefit.desc}</p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Dose & usage */}
            <div className={styles.sectionBlock}>
              <h2 className={styles.sectionTitle}>Dinacharya (Daily Protocol)</h2>
              <div style={{ padding: '32px', backgroundColor: 'var(--color-card)', border: '1px solid var(--color-border)', borderRadius: '20px' }}>
                <span className={styles.categoryBadge} style={{ marginBottom: '16px' }}>Directives</span>
                <p className="text-body" style={{ lineHeight: 1.8, fontSize: '0.95rem' }}>
                  {product.howToUse}
                </p>
                {product.caution && (
                  <div style={{ marginTop: '20px', borderTop: '1px solid rgba(220, 100, 100, 0.15)', paddingTop: '16px', color: 'rgba(230, 90, 90, 0.95)', display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.85rem' }}>
                    <ShieldAlert size={16} style={{ flexShrink: 0, marginTop: '2px', color: 'rgba(230, 90, 90, 0.95)' }} />
                    <div>
                      <strong>Caution:</strong> {product.caution}
                    </div>
                  </div>
                )}
                <div style={{ marginTop: '24px', borderTop: '1px solid var(--color-border)', paddingTop: '20px', fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
                  * Always consume with warm or room-temperature copper-treated water to support systemic bio-absorption.
                </div>
              </div>
            </div>

          </div>

          <div className={styles.sectionGrid}>
            
            {/* Ingredients Showcase */}
            <div className={styles.sectionBlock}>
              <h2 className={styles.sectionTitle}>Botanical Intelligence</h2>
              <div className={styles.ingredientsShowcase}>
                {product.ingredients.map((ing, i) => (
                  <div key={i} className={styles.ingCard}>
                    <h3 className={styles.ingName}>{ing.name}</h3>
                    <p className={styles.ingDesc}>{ing.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Scientific inspiration */}
            <div className={styles.sectionBlock}>
              <h2 className={styles.sectionTitle}>Scientific Validation</h2>
              <div style={{ padding: '32px', backgroundColor: 'rgba(213, 193, 135, 0.02)', border: '1px dashed var(--color-border)', borderRadius: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-gold-accent)' }}>
                  <FileText size={18} />
                  <span style={{ fontWeight: 600, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Peer-Reviewed Backing</span>
                </div>
                <blockquote style={{ fontStyle: 'italic', color: 'var(--color-text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                  "{product.researchQuote}"
                </blockquote>
                <div style={{ fontSize: '0.8rem', color: 'var(--color-gold-accent)', fontWeight: 500 }}>
                  — {product.researchJournal}
                </div>
              </div>
            </div>

          </div>

          <div className={styles.sectionGrid}>
            
            {/* FAQ */}
            <div className={styles.sectionBlock}>
              <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
              <div className={styles.faqAccordion}>
                {product.faqs.map((faq, i) => (
                  <div key={i} className={styles.faqItem}>
                    <h4 className={styles.faqQuestion}>
                      <HelpCircle size={16} className="text-accent" style={{ display: 'inline', marginRight: '8px', verticalAlign: 'middle', color: 'var(--color-accent-green)' }} />
                      {faq.q}
                    </h4>
                    <p className={styles.faqAnswer}>{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommended stack pairing */}
            <div className={styles.sectionBlock}>
              <h2 className={styles.sectionTitle}>Synergistic Protocol</h2>
              <div className={styles.pairingWidget}>
                <span className={styles.pairingBadge}>Curated Ecosystem</span>
                <h3 className={styles.pairingTitle}>{product.pairingStackName}</h3>
                <p className={styles.pairingDesc}>{product.pairingStackDesc}</p>
                <button onClick={handleAddStack} className={styles.btnPrimary} style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                  <span>Add Recommended Stack</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* FDA Compliance row */}
      <section style={{ padding: '40px 0', borderTop: '1px solid var(--color-border)', backgroundColor: 'var(--color-background-primary)', textAlign: 'center', opacity: 0.7, fontSize: '0.8rem' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          * These statements have not been evaluated by AYUSH or the FDA. These products are intended to support general metabolic wellness and physiological harmony and are not intended to diagnose, treat, prevent, or cure any disease. Individual responses may vary.
        </div>
      </section>

    </main>
  );
}
