
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";

import { Navbar } from "@/components/layout/navbar";
import { buttonVariants } from "@/components/ui/button";

const sections = [
  { id: "features", title: "Features" },
  { id: "builder", title: "Form Builder" },
  { id: "templates", title: "Templates" },
  { id: "analytics", title: "Analytics" },
  { id: "pricing", title: "Pricing" },
  { id: "faq", title: "Frequently asked questions" },
];

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <section
          className="
            relative flex min-h-screen flex-col
            items-center justify-center overflow-hidden
            bg-linear-to-br from-ivory via-blush to-ivory
            px-6 pb-20 pt-32 text-center
          "
        >
          <div className="
            mb-8 inline-flex items-center gap-2
            rounded-full border border-rose/30
            bg-white/50 px-4 py-2
            text-sm text-burgundy backdrop-blur-md
          ">
            <Sparkles size={16} />
            The creative form experience
          </div>

          <h1 className="
            max-w-4xl font-display text-5xl
            leading-tight text-wine md:text-7xl
          ">
            Not just forms.

            <span className="block italic text-burgundy">
              Beautiful experiences.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg text-muted">
            Create elegant, interactive forms without code.
            Turn every question into a meaningful experience.
          </p>

          <div className="
            mt-10 flex flex-wrap justify-center gap-4
          ">
            <Link
              href="/register"
              className={buttonVariants({ size: "lg" })}
            >
              Start building
              <ArrowUpRight size={18} />
            </Link>

            <Link
              href="#templates"
              className={buttonVariants({
                variant: "outline",
                size: "lg",
              })}
            >
              Explore templates
            </Link>
          </div>
        </section>

        {/* Temporary sections for navigation testing */}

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
