'use client';

import React, { useState, useEffect } from 'react';
import { useStore } from '@/store/useStore';
import { ProductDetail, PRODUCTS_DB } from '@/store/products';
import styles from './page.module.css';
import { ArrowLeft, Plus, Minus, Heart, Shield, Award, HelpCircle, FileText, ArrowRight, Check, ShieldAlert, Sparkles } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const IMAGE_MAP: Record<string, string> = {
  p1: '/diabetes_plain.jpg',
  p2: '/wellness_kit.jpg',
  p3: '/fasting_b_plus.jpg',
  p4: '/constipation_supplement.jpg',
  p5: '/joint_pain_oil.jpg',
  p6: '/hair_oil_1.png',
};

const PRODUCT_IMAGES: Record<string, string[]> = {
  p1: ['/diabetes_plain.jpg', '/diabetes_reversal.jpg', '/diabetes_a_plus.jpg', '/diabetes_ab_plus.jpg', '/diabetes_o_plus.jpg'],
  p2: ['/wellness_kit.jpg'],
  p3: ['/fasting_b_plus.jpg', '/fasting_directions.jpg', '/fasting_caution.jpg'],
  p4: ['/constipation_supplement.jpg'],
  p5: ['/joint_pain_oil.jpg'],
  p6: [
    '/hair_oil_1.png',
    '/hair_oil_2.png',
    '/hair_oil_3.png',
    '/hair_oil_4.png',
    '/hair_oil_5.png',
    '/hair_oil_6.png',
    '/hair_oil_7.png',
    '/hair_oil_8.png'
  ],
};

interface ProductVariation {
  name: string;
  desc: string;
  priceModifier: number;
  sizeLabel: string;
}

const PRODUCT_VARIATIONS: Record<string, ProductVariation[]> = {
  p1: [
    { name: 'Standard Protocol (1 Bottle)', desc: 'Single master formulation bottle optimized for individual metabolic balance.', priceModifier: 2499, sizeLabel: '1000 ML' },
    { name: 'Double Reversal Pack (Combo)', desc: 'Twin formulation bottles for uninterrupted 60-day glycemic support. Value pack (Save ₹1,998 over single bottle purchase).', priceModifier: 3000, sizeLabel: '2 x 1000 ML' },
    { name: 'Sovereign Family Protocol (3 Bottles)', desc: 'Triple bottles providing extensive 90-day metabolic shielding. Best value (Save ₹3,297).', priceModifier: 4200, sizeLabel: '3 x 1000 ML' }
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

interface Review {
  name: string;
  verified: boolean;
  rating: number;
  date: string;
  title: string;
  text: string;
  reviewImage?: string;
}

const PRODUCT_DISCLAIMERS: Record<string, string> = {
  p1: '* Consuming with copper-treated water or plain warm water assists in opening cellular micro-channels (Srotas).',
  p2: '* Consuming with copper-treated water or plain warm water assists in opening cellular micro-channels (Srotas).',
  p3: '* Consuming with copper-treated water or plain warm water assists in opening cellular micro-channels (Srotas).',
  p4: '* Consuming with plain warm water before sleep assists in bowel lubrication.',
  p5: '* Gentle warming before application enhances blood circulation and tissue absorption.',
  p6: '* Massaging the scalp for 5-10 minutes stimulates blood circulation and reactivates dormant follicles.',
};

const PRODUCT_REVIEWS: Record<string, Review[]> = {
  p1: [
    {
      name: "Ramesh Sharma",
      verified: true,
      rating: 5,
      date: "June 10, 2026",
      title: "Incredible glycemic stability",
      text: "My fasting blood sugar was consistently high (160+). After integrating Ajaveda with my normal routine for 45 days, it has stabilized around 110. Highly recommend to anyone looking for natural sugar control."
    },
    {
      name: "Vijay Patel",
      verified: true,
      rating: 5,
      date: "June 02, 2026",
      title: "Reduced my HbA1c from 8.2 to 6.4",
      text: "This is a life-saver. I was initially skeptical, but after taking it regularly before breakfast and dinner, my sugar levels have dropped significantly. Safe and highly effective."
    },
    {
      name: "Suresh Gupta",
      verified: true,
      rating: 5,
      date: "May 25, 2026",
      title: "Very safe with allopathy",
      text: "I take this along with my doctor-prescribed tablets. No side-effects at all, and it has given me great energy throughout the day."
    }
  ],
  p2: [
    {
      name: "Sunita Mehta",
      verified: true,
      rating: 5,
      date: "June 12, 2026",
      title: "Perfect trial pack",
      text: "Very gentle on my stomach and helped me check if Ayurvedic supplements suit my body. Highly recommended as a starter pack."
    },
    {
      name: "Anil Kapoor",
      verified: true,
      rating: 5,
      date: "June 01, 2026",
      title: "Primed my digestion",
      text: "Felt a noticeable difference in my morning digestion and bloating within 10 days of using this kit."
    }
  ],
  p3: [
    {
      name: "Rajesh Iyer",
      verified: true,
      rating: 5,
      date: "June 14, 2026",
      title: "Perfect fasting companion",
      text: "Doesn't break my intermittent fast and completely curbs my post-meal sluggishness and morning hunger pangs. Excellent product."
    },
    {
      name: "Preeti Desai",
      verified: true,
      rating: 5,
      date: "June 05, 2026",
      title: "Great metabolic energy",
      text: "My energy levels remain high throughout my 16-hour fasting window now. Highly recommended for sugar balance."
    }
  ],
  p4: [
    {
      name: "Harish Chandra",
      verified: true,
      rating: 5,
      date: "June 11, 2026",
      title: "Natural overnight relief",
      text: "Excellent non-habit forming laxative. Cleared my chronic constipation and bloating within two days of night use."
    },
    {
      name: "Meena Joshi",
      verified: true,
      rating: 5,
      date: "May 29, 2026",
      title: "No stomach cramps!",
      text: "Generic laxatives always gave me severe stomach pain, but this one is extremely gentle and keeps my bowel rhythm smooth."
    }
  ],
  p5: [
    {
      name: "Arun Jaitley",
      verified: true,
      rating: 5,
      date: "June 08, 2026",
      title: "Joint stiffness is gone",
      text: "My knee joints used to make cracking noises and hurt in the mornings. Massaging with the joint pain oil twice daily has restored smooth mobility. Safe to use and really works."
    },
    {
      name: "Devendra Singh",
      verified: true,
      rating: 5,
      date: "May 24, 2026",
      title: "Back pain relief",
      text: "Excellent deep-penetrating oil. Alleviated my lower back stiffness and chronic muscle soreness within a week."
    }
  ],
  p6: [
    {
      name: "Gauri L.",
      verified: true,
      rating: 5,
      date: "June 10, 2026",
      title: "Great!",
      text: "I have been using this hair oil for 3 weeks and it has really stopped my hair fall. My hair feels so soft now.",
      reviewImage: "/hair_oil_1.png"
    },
    {
      name: "Komalpreet Kaur",
      verified: true,
      rating: 5,
      date: "May 28, 2026",
      title: "Hair fall stopped in 3 weeks!",
      text: "I bought the Kesha Shirotvak hair oil for my hair fall issues. The texture is extremely light, not sticky at all like local oils. Within three weeks of regular scalp massage, my hair fall has completely stopped."
    },
    {
      name: "Priya Nair",
      verified: true,
      rating: 5,
      date: "May 18, 2026",
      title: "Shiny, soft and healthy hair",
      text: "This oil smells wonderful and makes my hair look extremely shiny and soft without being greasy. Absolute favorite."
    }
  ]
};

export default function ProductDetailsClient({ product }: { product: ProductDetail }) {
  const id = product.id;
  const { addToCart, setCartOpen, answers } = useStore();
  const [quantity, setQuantity] = useState(1);
  const [showStickyBar, setShowStickyBar] = useState(false);

  const getShareUrl = (platform: 'facebook' | 'twitter' | 'pinterest') => {
    if (typeof window === 'undefined') return '#';
    const url = window.location.href;
    const title = product.title;
    const media = window.location.origin + (IMAGE_MAP[product.id] || '');
    
    if (platform === 'facebook') {
      return `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
    }
    if (platform === 'twitter') {
      return `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`;
    }
    if (platform === 'pinterest') {
      return `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}&media=${encodeURIComponent(media)}&description=${encodeURIComponent(title)}`;
    }
    return '#';
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 600) {
        setShowStickyBar(true);
      } else {
        setShowStickyBar(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // States for variations
  const variations = PRODUCT_VARIATIONS[id] || [];
  const [selectedVarIndex, setSelectedVarIndex] = useState(0);
  const activeVariation = variations[selectedVarIndex];

  // States for variants (relevant for p1 and p3)
  const [selectedBloodGroup, setSelectedBloodGroup] = useState<string>(() => {
    if (id === 'p3') {
      return (answers?.bloodGroup === 'B+' || answers?.bloodGroup === 'B-' ? 'B+' : 'O+');
    }
    return answers?.bloodGroup || 'A+';
  });
  
  const [selectedCareTier, setSelectedCareTier] = useState<string>('Integrated Care (with medicine)');

  // States for image gallery
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  const isP1 = product.id === 'p1';
  const isP3 = product.id === 'p3';

  // Reset active image index when blood group or product changes
  useEffect(() => {
    setActiveImageIdx(0);
  }, [selectedBloodGroup, id]);

  // Dynamically build image list for current product
  let images = [...(PRODUCT_IMAGES[id] || ['/diabetes_plain.jpg'])];

  if (isP1) {
    let selectedImage = '/diabetes_plain.jpg';
    if (selectedBloodGroup === 'A+' || selectedBloodGroup === 'A-') selectedImage = '/diabetes_a_plus.jpg';
    else if (selectedBloodGroup === 'AB+' || selectedBloodGroup === 'AB-') selectedImage = '/diabetes_ab_plus.jpg';
    else if (selectedBloodGroup === 'O+' || selectedBloodGroup === 'O-') selectedImage = '/diabetes_o_plus.jpg';
    else if (selectedBloodGroup === 'B+' || selectedBloodGroup === 'B-') selectedImage = '/diabetes_plain.jpg';

    images = [selectedImage, ...images.filter(img => img !== selectedImage)];

    if (selectedBloodGroup === 'B+' || selectedBloodGroup === 'B-') {
      images = ['diabetes_b_custom', ...images];
    }
  }

  if (isP3) {
    if (selectedBloodGroup === 'O+') {
      images = ['O+_custom', ...images];
    }
  }

  const safeIdx = activeImageIdx < images.length ? activeImageIdx : 0;
  const activeImage = images[safeIdx];

  // Calculate current price dynamically based on chosen variation and care protocol

  // Restorative Balance modifier: Single is +2000 (4499), Double is +1500 (4500) to match Shopify pricing, Triple is +2000 (6200).
  const calculatePrice = () => {
    if (!activeVariation) return product.price;
    if (isP1 && selectedCareTier === 'Restorative Balance (no medicine)') {
      if (activeVariation.name.includes('Double')) {
        return 4500;
      }
      if (activeVariation.name.includes('Family')) {
        return 6200;
      }
      return 4499; // Standard Single bottle for non-medicine user
    }
    return activeVariation.priceModifier;
  };

  const currentPrice = calculatePrice();

  const handleAdd = () => {
    const image = IMAGE_MAP[product.id] || '/product_bottle.png';
    addToCart({
      id: product.id,
      title: product.title,
      price: currentPrice,
      positioning: product.category,
      image: image,
      selectedBloodGroup: (isP1 || isP3) ? selectedBloodGroup : undefined,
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
        const isProductP3 = p.id === 'p3';
        const image = IMAGE_MAP[p.id] || '/product_bottle.png';
        addToCart({
          id: p.id,
          title: p.title,
          price: isProductP1 && selectedCareTier === 'Restorative Balance (no medicine)' ? 4499 : p.price,
          positioning: p.category,
          image: image,
          selectedBloodGroup: isProductP1 ? selectedBloodGroup : (isProductP3 ? (selectedBloodGroup === 'B+' || selectedBloodGroup === 'B-' ? 'B+' : 'O+') : undefined),
          selectedCareTier: isProductP1 ? selectedCareTier : undefined
        });
      }
    });
    setCartOpen(true);
  };

  // Build warm WhatsApp message targeting older elders / boomers
  const getWhatsAppLink = () => {
    const careText = isP1 ? ` [Care Protocol: ${selectedCareTier}, Blood Group: ${selectedBloodGroup}]` : '';
    const message = `Namaste, I want to order ${product.title} (${activeVariation?.name || product.size}) for ₹${currentPrice}${careText}. Please guide me on how to pay via Google Pay/PhonePe and complete my order.`;
    return `https://api.whatsapp.com/send/?phone=917838311988&text=${encodeURIComponent(message)}`;
  };

  return (
    <div className={styles.grid}>
      
      {/* Left - Interactive Visual & Image Gallery */}
      <div className={styles.visualContainer}>
        <div className={styles.visualWrapper}>
          <div className={styles.visualGlow}></div>
          
          {/* Dynamic Image / Custom O+ slide rendering */}
          {activeImage === 'O+_custom' ? (
            <div className={styles.customSlide}>
              <div className={styles.slideWatermark}>AJAVEDA</div>
              <div className={styles.slideLayout}>
                {/* Left: Bottle Image */}
                <div className={styles.slideBottleCol}>
                  <img 
                    src="/fasting_b_plus.jpg" 
                    alt="AJAVEDA Fasting Powder" 
                    width={140} 
                    height={140}
                    className={styles.slideBottleImg}
                  />
                </div>
                
                {/* Right: Info */}
                <div className={styles.slideInfoCol}>
                  <div className={styles.slideLogoRow}>
                    <span className={styles.slideLogoText}>AJAVEDA</span>
                    <span className={styles.slideLogoSub}>THE CHAKRA OF HEALTH</span>
                  </div>
                  
                  <h3 className={styles.slideTitle}>
                    ROOT-OUT THE CAUSES & CONDITIONS OF BLOOD GROUP
                    <span className={styles.slideBloodGroup}>O+</span>
                  </h3>
                  
                  <div className={styles.slidePillsGrid}>
                    <span className={styles.slidePill}>Kapha stagnation</span>
                    <span className={styles.slidePill}>Slow sugar clearance</span>
                    <span className={styles.slidePill}>Fluid retention (Ama)</span>
                    <span className={styles.slidePill}>Post-meal sluggishness</span>
                    <span className={styles.slidePill}>Digestive heaviness</span>
                    <span className={styles.slidePill}>Low metabolic rate</span>
                    <span className={styles.slidePill}>Chronic fatigue</span>
                    <span className={styles.slidePill}>Kapha weight gain</span>
                  </div>
                </div>
              </div>
              <div className={styles.slideFooter}>www.ajaveda.com</div>
            </div>
          ) : activeImage === 'diabetes_b_custom' ? (
            <div className={styles.customSlide} style={{ background: 'linear-gradient(135deg, #fdfdf5 0%, #f4f5df 100%)' }}>
              <div className={styles.slideWatermark}>AJAVEDA</div>
              <div className={styles.slideLayout}>
                {/* Left: Bottle Image */}
                <div className={styles.slideBottleCol}>
                  <img 
                    src="/diabetes_plain.jpg" 
                    alt="AJAVEDA Diabetes Supplement" 
                    width={140} 
                    height={140}
                    className={styles.slideBottleImg}
                  />
                </div>
                
                {/* Right: Info */}
                <div className={styles.slideInfoCol}>
                  <div className={styles.slideLogoRow}>
                    <span className={styles.slideLogoText}>AJAVEDA</span>
                    <span className={styles.slideLogoSub}>THE CHAKRA OF HEALTH</span>
                  </div>
                  
                  <div style={{ marginTop: '5px' }}>
                    <span style={{ fontSize: '0.75rem', color: '#607943', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      For People with Diabetes
                    </span>
                    <h3 className={styles.slideTitle} style={{ fontSize: '1.4rem', color: '#4a1515', fontWeight: 800, marginTop: '2px' }}>
                      Group <span style={{ color: '#c94c4c', fontSize: '1.8rem', fontWeight: 900 }}>B+</span>
                    </h3>
                  </div>

                  <div style={{ display: 'flex', gap: '8px', marginTop: '6px' }}>
                    <span className={styles.slidePill} style={{ backgroundColor: '#ffffff', borderColor: '#8cb068', color: '#3b4d27' }}>🌱 100% Herbal</span>
                    <span className={styles.slidePill} style={{ backgroundColor: '#ffffff', borderColor: '#8cb068', color: '#3b4d27' }}>🍃 100% Organic</span>
                  </div>
                  
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '10px', fontSize: '0.65rem', fontWeight: 700, color: '#607943', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    <span>FDA</span> • <span>ISO</span> • <span>HACCP</span> • <span>GMP</span> • <span>FSSAI</span>
                  </div>
                </div>
              </div>
              <div className={styles.slideFooter}>www.ajaveda.com</div>
            </div>
          ) : (
            <img 
              src={activeImage} 
              alt={product.title} 
              className={styles.productImage}
            />
          )}
        </div>

        {/* Thumbnails list */}
        {images.length > 1 && (
          <div className={styles.thumbnails}>
            {images.map((img, idx) => {
              const isActive = safeIdx === idx;
              return (
                <button 
                  key={idx}
                  onClick={() => setActiveImageIdx(idx)}
                  className={`${styles.thumbnail} ${isActive ? styles.thumbnailActive : ''}`}
                  type="button"
                >
                  {img === 'O+_custom' ? (
                    <div className={styles.thumbnailCustom}>
                      <span>O+</span>
                      <span>Target</span>
                    </div>
                  ) : img === 'diabetes_b_custom' ? (
                    <div className={styles.thumbnailCustom} style={{ color: '#c94c4c' }}>
                      <span>B+</span>
                      <span>Target</span>
                    </div>
                  ) : (
                    <div className={styles.thumbnailImageWrapper}>
                      <img 
                        src={img} 
                        alt={`thumbnail-${idx}`} 
                        style={{ objectFit: 'contain', width: '100%', height: '100%' }}
                      />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        )}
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
          <span className={styles.badgePill}>100% Forest Herbs</span>
          <span className={styles.badgePill}>Lab Screened Safety</span>
          <span className={styles.badgePill}>WHO-GMP Quality</span>
          <span className={styles.badgePill}>Free shipping PAN India</span>
          <span className={styles.badgePill}>15-Day Evident Returns</span>
        </div>

        <p className={styles.description}>{product.description}</p>

        {/* Universal Sovereign Variations Selector Widget */}
        {variations.length > 0 && (
          <div style={{ borderTop: '1px solid var(--color-border)', borderBottom: '1px solid var(--color-border)', padding: '20px 0', margin: '20px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h4 style={{ fontSize: '0.825rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-secondary)', marginBottom: '4px', fontWeight: 600 }}>
              Select Formulation Pack Option
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {variations.map((v, idx) => {
                const varPrice = isP1 && selectedCareTier === 'Restorative Balance (no medicine)'
                  ? (v.name.includes('Double') ? 4500 : (v.name.includes('Family') ? 6200 : 4499))
                  : v.priceModifier;
                return (
                  <div
                    key={v.name}
                    onClick={() => setSelectedVarIndex(idx)}
                    style={{
                      padding: '12px 16px',
                      border: '1px solid',
                      borderColor: selectedVarIndex === idx ? 'var(--color-accent-green)' : 'var(--color-border)',
                      backgroundColor: selectedVarIndex === idx ? 'rgba(15, 84, 40, 0.04)' : 'transparent',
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
                      ₹{varPrice}
                    </span>
                  </div>
                );
              })}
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
                    onClick={() => {
                      setSelectedBloodGroup(bg);
                      setActiveImageIdx(images.length - 1); // Auto select the blood group slide
                    }}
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
                    desc: 'For those currently taking doctor-prescribed diabetes tablets. Safe to take concurrently.',
                    priceLabel: 'Standard Rate'
                  },
                  { 
                    name: 'Insulin Assist (for Insulin users)', 
                    desc: 'Optimized support structure specifically for active insulin consumers.',
                    priceLabel: 'Standard Rate'
                  },
                  { 
                    name: 'Restorative Balance (no medicine)', 
                    desc: 'Premium organic extraction designed for those seeking natural metabolic support without chemical therapeutics.',
                    priceLabel: 'Premium Organic Extraction'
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

        {/* Conditionally Render Custom Variant Selectors for p3 (Fasting Powder) */}
        {isP3 && (
          <div style={{ borderBottom: '1px solid var(--color-border)', paddingBottom: '24px', marginBottom: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            
            {/* Blood Group Option for Fasting Powder */}
            <div>
              <h4 style={{ fontSize: '0.825rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-secondary)', marginBottom: '10px', fontWeight: 600 }}>
                Confirm Your Blood Group (Optimized for O+ & B+)
              </h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
                {['O+', 'B+'].map((bg) => (
                  <button
                    key={bg}
                    onClick={() => {
                      setSelectedBloodGroup(bg);
                      setActiveImageIdx(images.length - 1); // Auto select the custom/B+ slide
                    }}
                    style={{
                      padding: '12px 16px',
                      border: '1px solid',
                      borderColor: selectedBloodGroup === bg ? 'var(--color-accent-green)' : 'var(--color-border)',
                      backgroundColor: selectedBloodGroup === bg ? 'rgba(74, 93, 51, 0.06)' : 'transparent',
                      color: selectedBloodGroup === bg ? 'var(--color-accent-green)' : 'var(--color-text-primary)',
                      borderRadius: '10px',
                      fontSize: '0.95rem',
                      fontWeight: selectedBloodGroup === bg ? '600' : '400',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '4px'
                    }}
                  >
                    <span style={{ fontSize: '1.2rem', fontWeight: 700 }}>{bg}</span>
                    <span style={{ fontSize: '0.75rem', opacity: 0.8 }}>View Custom Panel</span>
                  </button>
                ))}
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
            <span className={styles.offerTitle}>First Order Discount</span>
            <span className={styles.offerCodeRow}>
              Use Code: <span className={styles.promoCode}>AJAVEDA5</span> for extra savings
            </span>
          </div>
        </div>

        {/* Purchase Box */}
        <div className={styles.purchaseControls}>
          <div className={styles.qtyRow}>
            <span className={styles.qtyLabel}>Quantity:</span>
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
            
            {/* Direct WhatsApp Ordering Widget for Elders / Boomers */}
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.whatsappBtn}
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                <path d="M12.012 2c-5.506 0-9.988 4.482-9.988 9.988 0 1.758.459 3.473 1.332 4.984L2 22l5.166-1.355c1.459.797 3.102 1.219 4.846 1.219h.004c5.502 0 9.984-4.482 9.984-9.988 0-2.66-1.035-5.16-2.914-7.039A9.924 9.924 0 0 0 12.012 2zm5.797 13.918c-.246.695-1.43 1.277-1.961 1.348-.484.062-.977.297-3.086-.535-2.543-1.004-4.148-3.586-4.273-3.754-.125-.168-1.023-1.36-1.023-2.59 0-1.23.645-1.836.875-2.09.23-.254.504-.316.672-.316.168 0 .336.004.48.012.152.008.355-.062.559.426.207.496.711 1.734.773 1.86.063.125.106.273.02.445-.086.172-.133.277-.266.43-.133.156-.281.348-.402.469-.137.133-.281.277-.121.55.16.27.711 1.172 1.523 1.895.836.746 1.543.977 1.762 1.082.219.105.348.086.477-.063.129-.148.555-.648.703-.871.148-.223.297-.184.504-.106.207.078 1.316.621 1.543.734.227.113.379.168.434.262.055.094.055.547-.191 1.242z"/>
              </svg>
              <span>Order Directly on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Trust & Certifications Footer Row */}
        <div className={styles.trustFooterRow}>
          <div className={styles.securityStrip}>
            <div className={styles.securityItem}>
              <span className={styles.bulletDot}></span>
              <span>FREE COD SHIPPING PAN INDIA</span>
            </div>
            <div className={styles.securityItem}>
              <span className={styles.bulletDot}></span>
              <span>100% SECURE CHECKOUT</span>
            </div>
          </div>

          <div className={styles.certifiedWithBox}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <span className={styles.certifiedLabel}>Tested Efficacy Standards</span>
              <span style={{ fontSize: '0.725rem', color: 'var(--color-text-secondary)' }}>FSSAI & WHO-GMP Compliant Manufacturing</span>
            </div>
            <div className={styles.certImageStrip}>
              <div className={styles.certImageWrapper}>
                <img 
                  src="/haccp_certified.jpg" 
                  alt="HACCP Certified" 
                  style={{ objectFit: 'contain', width: '40px', height: '40px' }}
                />
              </div>
              <div className={styles.certImageWrapper}>
                <img 
                  src="/lab_tested.jpg" 
                  alt="Lab Tested" 
                  style={{ objectFit: 'contain', width: '40px', height: '40px' }}
                />
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Editorial Storytelling Sections */}
      <div className={styles.sectionsContainer} style={{ gridColumn: 'span 2', marginTop: '40px' }}>
        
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
                {PRODUCT_DISCLAIMERS[id] || '* Consuming with copper-treated water or plain warm water assists in opening cellular micro-channels (Srotas).'}
              </div>
              
              {/* Social Sharing Icons */}
              <div className={styles.shareRow}>
                <span className={styles.shareLabel}>Share Formulation:</span>
                <div className={styles.shareButtons}>
                  <a href={getShareUrl('facebook')} target="_blank" rel="noopener noreferrer" className={styles.shareLink}>Facebook</a>
                  <a href={getShareUrl('twitter')} target="_blank" rel="noopener noreferrer" className={styles.shareLink}>Twitter</a>
                  <a href={getShareUrl('pinterest')} target="_blank" rel="noopener noreferrer" className={styles.shareLink}>Pinterest</a>
                </div>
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

        {/* Customer Reviews Section */}
        <div className={styles.reviewsSection}>
          <h2 className={styles.sectionTitle}>Customer Reviews</h2>
          <div className={styles.reviewsSummaryCard}>
            <div className={styles.ratingOverview}>
              <div className={styles.ratingNumber}>4.9</div>
              <div className={styles.ratingStars}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} style={{ color: 'var(--color-gold-accent)', fontSize: '1.5rem' }}>★</span>
                ))}
              </div>
              <div className={styles.ratingCount}>76 verified reviews</div>
            </div>
            
            <div className={styles.ratingBars}>
              {[
                { stars: 5, pct: 92 },
                { stars: 4, pct: 6 },
                { stars: 3, pct: 2 },
                { stars: 2, pct: 0 },
                { stars: 1, pct: 0 },
              ].map((bar) => (
                <div key={bar.stars} className={styles.ratingBarRow}>
                  <span className={styles.barStarLabel}>{bar.stars} ★</span>
                  <div className={styles.barTrack}>
                    <div className={styles.barFill} style={{ width: `${bar.pct}%` }}></div>
                  </div>
                  <span className={styles.barPctLabel}>{bar.pct}%</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className={styles.reviewsList}>
            {(PRODUCT_REVIEWS[id] || []).map((review, idx) => (
              <div key={idx} className={styles.reviewCard}>
                <div className={styles.reviewHeader}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <span className={styles.reviewAuthor}>
                      {review.name} {review.verified && <span style={{ color: 'var(--color-accent-green)', fontSize: '0.75rem', fontWeight: 600 }}>✓ Verified Buyer</span>}
                    </span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>{review.date}</span>
                  </div>
                  <div style={{ display: 'flex', gap: '2px' }}>
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <span key={i} style={{ color: 'var(--color-gold-accent)', fontSize: '1rem' }}>★</span>
                    ))}
                  </div>
                </div>
                <h4 className={styles.reviewTitle}>{review.title}</h4>
                {review.reviewImage && (
                  <div style={{ display: 'flex', gap: '16px', marginTop: '12px', marginBottom: '12px' }}>
                    <div style={{ width: '80px', height: '80px', borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--color-border)', flexShrink: 0, position: 'relative' }}>
                      <img src={review.reviewImage} alt="Review attachment" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                  </div>
                )}
                <p className={styles.reviewText}>{review.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Yellow Banners Section from Original Shopify Mirror */}
        <div className={styles.bannerContainer}>
          <div className={styles.bannerWrapper}>
            <img 
              src="/banner_benefits.jpg" 
              alt="Natural Benefits You Can Count On: Enhances Insulin Activity, Protects Against Diabetes Linked Issues, Helps Control Blood Sugar Levels" 
              className={styles.bannerImage}
            />
          </div>
          <div className={styles.bannerWrapper}>
            <img 
              src="/banner_how_to_use.jpg" 
              alt="How to Use Our Ajaveda Herbal Supplement: Step 1: Take a 30ml dose after 30 minutes of every meal. Step 2: Recommended twice a day for a better result." 
              className={styles.bannerImage}
            />
          </div>
        </div>

      </div>

      {/* Sticky Bottom Bar for Mobile/Desktop */}
      {showStickyBar && (
        <div className={styles.stickyBottomBar}>
          <div className={styles.stickyContainer}>
            <div className={styles.stickyInfo}>
              <div className={styles.stickyImgWrapper}>
                <img 
                  src={activeImage === 'O+_custom' || activeImage === 'diabetes_b_custom' ? IMAGE_MAP[product.id] : activeImage} 
                  alt={product.title} 
                  className={styles.stickyImg}
                />
              </div>
              <div className={styles.stickyTextCol}>
                <h4 className={styles.stickyTitle}>{product.title.length > 30 ? `${product.title.slice(0, 27)}...` : product.title}</h4>
                <span className={styles.stickyPrice}>₹{currentPrice}</span>
              </div>
            </div>
            <button onClick={handleAdd} className={styles.stickyAddBtn}>
              Add to Cart
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
