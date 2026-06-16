import React from 'react';
import type { Metadata } from 'next';
import { PRODUCTS_DB } from '@/store/products';
import styles from './page.module.css';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import ProductDetailsClient from './ProductDetailsClient';

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const product = PRODUCTS_DB[resolvedParams.id];
  
  if (!product) {
    return {
      title: 'Product Not Found | AJAVEDA',
      description: 'The premium Ayurvedic formulation could not be found.',
    };
  }

  // Highly optimized SEO titles targeting key concern areas for Boomers & Millennials
  let seoTitle = `${product.title} | AJAVEDA`;
  if (product.id === 'p1') {
    seoTitle = `${product.title} | Ayurvedic Medicine for Sugar Control & Diabetes Wellness`;
  } else if (product.id === 'p2') {
    seoTitle = `${product.title} | Ayurvedic Trial Pack & Wellness Kit`;
  } else if (product.id === 'p3') {
    seoTitle = `${product.title} | Ayurvedic Fasting Powder for Glucose Metabolism`;
  } else if (product.id === 'p4') {
    seoTitle = `${product.title} | Ayurvedic Laxative Medicine for Constipation Relief`;
  } else if (product.id === 'p5') {
    seoTitle = `${product.title} | Ayurvedic Mahanarayan Oil for Joint Pain & Knee Stiffness`;
  } else if (product.id === 'p6') {
    seoTitle = `${product.title} | Ayurvedic Bhringraj Hair Oil for Hair Growth & Fall Control`;
  }

  return {
    title: seoTitle,
    description: `${product.description.substring(0, 150)}. Pure forest extracts, AYUSH certified, heavy-metal screened, steroid-free, and safe with allopathic tablets.`,
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const resolvedParams = await params;
  const product = PRODUCTS_DB[resolvedParams.id];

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

  return (
    <main className={styles.page}>
      
      {/* Product Hero */}
      <section className={styles.hero}>
        <div className="container">
          
          <div className={styles.breadcrumbs}>
            <Link href="/" className={styles.breadcrumbLink}>Home</Link>
            <span className={styles.breadcrumbDivider}>/</span>
            <Link href="/collection" className={styles.breadcrumbLink}>Formulations</Link>
            <span className={styles.breadcrumbDivider}>/</span>
            <span className={styles.activeBreadcrumb}>{product.title}</span>
          </div>

          <ProductDetailsClient product={product} />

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
