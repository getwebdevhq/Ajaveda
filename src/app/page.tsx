import { Hero } from '@/components/Hero';
import { TrustStrip } from '@/components/TrustStrip';
import { TransformationMetrics } from '@/components/TransformationMetrics';
import { ShopByConcern } from '@/components/ShopByConcern';
import { ScientificValidation } from '@/components/ScientificValidation';
import { ProductShowcase } from '@/components/ProductShowcase';
import { AuthoritySection } from '@/components/AuthoritySection';
import { WellnessExperience } from '@/components/WellnessExperience';
import { RealResults } from '@/components/RealResults';
import { IngredientPhilosophy } from '@/components/IngredientPhilosophy';
import { CTA, Footer } from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Hero />
      <TrustStrip />
      <TransformationMetrics />
      <ShopByConcern />
      <ScientificValidation />
      <ProductShowcase />
      <AuthoritySection />
      <WellnessExperience />
      <RealResults />
      <IngredientPhilosophy />
      <CTA />
      <Footer />
    </main>
  );
}







