import React from 'react';
import type { Metadata } from 'next';
import { Hero } from '@/components/Hero';
import { AssessmentFlow } from '@/components/AssessmentFlow';
import { FounderStory } from '@/components/FounderStory';
import { TrustMetrics } from '@/components/TrustMetrics';
import { ProductShowcase } from '@/components/ProductShowcase';
import { IngredientPhilosophy } from '@/components/IngredientPhilosophy';
import { LatestProducts } from '@/components/LatestProducts';
import { ProblemSolution } from '@/components/ProblemSolution';
import { BloodGroupMatch } from '@/components/BloodGroupMatch';
import { CTA } from '@/components/CTA';
import { WellnessExperience } from '@/components/WellnessExperience';
import { RecoverySystem } from '@/components/RecoverySystem';
import { Consultation } from '@/components/Consultation';
import { Certifications } from '@/components/Certifications';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'AJAVEDA | Personalized Ayurvedic Medicine for Sugar Control & Joint Pain',
  description: 'Buy certified Ayurvedic medicines online. Sourced from forest herbs, AYUSH Ministry compliant, and heavy-metal tested. Safe to consume alongside allopathic tablets.',
};

export default function Home() {
  return (
    <main style={{ minHeight: '100vh', overflowX: 'hidden' }}>
      {/* 1. Premium Hero Section */}
      <Hero />

      {/* 2. Interactive Wellness Assessment (highest priority) */}
      <AssessmentFlow />

      {/* 3. Editorial Split Layout Founder Story */}
      <FounderStory />

      {/* 4. Statistics Milestone Bar */}
      <TrustMetrics />

      {/* 5. Product showcase for 5 primary products */}
      <ProductShowcase />

      {/* 6. Ingredient Storytelling Grid */}
      <IngredientPhilosophy />

      {/* 7. Featured Collection slider */}
      <LatestProducts />

      {/* 8. Before & After Lifestyle transformation banner */}
      <ProblemSolution />

      {/* 9. Interactive Blood Group Selector */}
      <BloodGroupMatch />

      {/* 10. Premium bottom CTA banner */}
      <CTA />

      {/* 11. "Why AJAVEDA" Benefits Grid */}
      <WellnessExperience />

      {/* 12. Feature Showcase split cards */}
      <RecoverySystem />

      {/* 13. Expert Guidance consultation banner */}
      <Consultation />

      {/* 14. Trust Certifications row */}
      <Certifications />

      {/* 15. Premium Footer with newsletter sign-up */}
      <Footer />
    </main>
  );
}
