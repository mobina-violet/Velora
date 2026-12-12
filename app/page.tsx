
import { Navbar } from "@/components/layout/navbar";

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

const sections = [
  { id: "analytics", title: "Analytics" },
  { id: "pricing", title: "Pricing" },
  {
    id: "faq",
    title: "Frequently asked questions",
  },
];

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

        {sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="
              flex min-h-[50vh] scroll-mt-28
              items-center justify-center
              border-t border-border px-6 py-20
            "
          >
            <h2 className="
              font-display text-4xl text-primary
            ">
              {section.title}
            </h2>
          </section>
        ))}
      </main>
    </>
  );
}
