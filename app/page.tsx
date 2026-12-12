
import { Navbar } from
  "@/components/layout/navbar";

import { SiteFooter } from
  "@/components/layout/site-footer";

import { BackToTop } from
  "@/components/ui/back-to-top";

import { HeroSection } from
  "@/features/landing/components/hero/hero-section";

import { FeaturesSection } from
  "@/features/landing/components/features/feature-section";

import { BuilderSection } from
  "@/features/landing/components/builder/builder-section";

import { BuilderProvider } from
  "@/features/landing/components/builder/builder-context";

import { TemplatesSection } from
  "@/features/landing/components/templates/template-section";

import { AnalyticsSection } from
  "@/features/landing/components/analytics/analytics-section";

import { PricingSection } from
  "@/features/landing/components/pricing/pricing-section";

import { FAQSection } from
  "@/features/landing/components/faq/faq-section";

import { FinalCTA } from
  "@/features/landing/components/cta/final-cta";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <HeroSection />

        <FeaturesSection />

        <BuilderProvider>
          <BuilderSection />
          <TemplatesSection />
        </BuilderProvider>

        <AnalyticsSection />

        <PricingSection />

        <FAQSection />

        <FinalCTA />
      </main>

      <SiteFooter />

      <BackToTop />
    </>
  );
}
