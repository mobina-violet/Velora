
import { Navbar } from
  "@/components/layout/navbar";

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

        <section
          id="faq"
          className="
            flex min-h-[50vh] scroll-mt-28
            items-center justify-center
            border-t border-border px-6 py-20
          "
        >
          <h2 className="
            font-display text-4xl text-primary
          ">
            Frequently asked questions
          </h2>
        </section>
      </main>
    </>
  );
}
