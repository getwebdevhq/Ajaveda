'use client';

import React, { useState } from 'react';
import { useStore } from '@/store/useStore';
import { PRODUCTS_LIST } from '@/store/products';
import styles from './page.module.css';
import { Heart, Award, Shield, ArrowRight } from 'lucide-react';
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

const CATEGORIES = ["All", "Metabolic Wellness", "Digestive Support", "Mobility Relief", "Hair Care", "Starter Solutions"];

export default function CollectionPage() {
  const { addToCart, setCartOpen, answers } = useStore();
  const [activeTab, setActiveTab] = useState("All");

  const filteredProducts = activeTab === "All" 
    ? PRODUCTS_LIST 
    : PRODUCTS_LIST.filter(p => p.category === activeTab);

  const handleAddToCart = (prod: typeof PRODUCTS_LIST[0]) => {
    // If it's the diabetes supplement, use the user's analyzed blood group from the assessment, or a sensible default
    const isP1 = prod.id === 'p1';
    const chosenBloodGroup = isP1 ? (answers?.bloodGroup || 'A+') : undefined;
    const chosenCareTier = isP1 ? 'Integrated Care (with medicine)' : undefined;
    const image = IMAGE_MAP[prod.id] || '/product_bottle.png';
    
    addToCart({
      id: prod.id,
      title: prod.title,
      price: prod.price,
      positioning: prod.positioning,
      image: image,
      selectedBloodGroup: chosenBloodGroup,
      selectedCareTier: chosenCareTier
    });
    setCartOpen(true);
  };

  return (
    <main className={styles.page}>
      
      {/* Editorial Header */}
      <section className={styles.hero}>
        <div className={styles.heroGlow}></div>
        <div className="container">
          <h1 className={styles.title}>Sovereign Formulations</h1>
          <p className={styles.subtitle}>
            A curated ecosystem of premium Ayurvedic wellness systems, clinically inspired and engineered to align with your unique metabolic baseline.
          </p>
        </div>
      </section>

      {/* Tabs Control & Showcase */}
      <section className={styles.collectionSection}>
        <div className="container">
          
          {/* Tabs Filter */}
          <div className={styles.tabsContainer}>
            {CATEGORIES.map(cat => (
              <button 
                key={cat} 
                className={`${styles.tab} ${activeTab === cat ? styles.activeTab : ''}`}
                onClick={() => setActiveTab(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid Layout */}
          <div className={styles.grid}>
            {filteredProducts.map((prod) => (
              <div key={prod.id} className={styles.card}>
                <div className={styles.cardGlow}></div>
                
                {/* Product Photo */}
                <div className={styles.imageWrapper}>
                  <img 
                    src={IMAGE_MAP[prod.id] || '/product_bottle.png'} 
                    alt={prod.title} 
                    className={styles.image}
                  />
                </div>

                <span className={styles.category}>{prod.positioning}</span>
                <h3 className={styles.cardTitle}>
                  {prod.title} {prod.size && <span style={{ fontSize: '0.8rem', fontWeight: 400, opacity: 0.7 }}>({prod.size})</span>}
                </h3>
                <p className={styles.description}>{prod.description}</p>
                
                {/* Benefits */}
                <div className={styles.highlightRow}>
                  <div className={styles.highlightTag}>
                    <Heart size={12} className="text-accent" style={{ color: 'var(--color-accent-green)' }} />
                    <span>{prod.benefits[0]?.title || 'Sustained Ayurvedic Harmony'}</span>
                  </div>
                </div>

                {/* Macro Ingredients tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '32px' }}>
                  {prod.ingredients.map(ing => (
                    <span key={ing.name} style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', border: '1px solid var(--color-border)', padding: '4px 10px', borderRadius: '12px' }}>
                      {ing.name}
                    </span>
                  ))}
                </div>

                {/* Footer Controls */}
                <div className={styles.cardFooter}>
                  <span className={styles.price}>₹{prod.price}</span>
                  <div className={styles.buttonGroup}>
                    <Link href={`/products/${prod.id}`}>
                      <button className={styles.btnMinimal}>
                        Explore Story
                      </button>
                    </Link>
                    <button onClick={() => handleAddToCart(prod)} className={styles.btnPrimary}>
                      Add to Stack
                    </button>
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
