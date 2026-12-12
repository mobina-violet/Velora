
import Link from "next/link";

import {
  ArrowUpRight,
  Heart,
  Sparkles,
} from "lucide-react";

import { BrandLogo } from "./brand-logo";

const footerGroups = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "/#features" },
      { label: "Form builder", href: "/#builder" },
      { label: "Templates", href: "/#templates" },
      { label: "Analytics", href: "/#analytics" },
    ],
  },
  {
    title: "Discover",
    links: [
      { label: "Pricing", href: "/#pricing" },
      { label: "FAQ", href: "/#faq" },
      { label: "Playground", href: "/#builder" },
    ],
  },
  {
    title: "Velora",
    links: [
      { label: "Home", href: "/" },
      { label: "Our experience", href: "/#features" },
      { label: "Start creating", href: "/#builder" },
    ],
  },
];

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="
      relative isolate overflow-hidden
      bg-wine text-white
    ">
      {/* Decorative typography */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -bottom-20 left-1/2 -z-10
          hidden -translate-x-1/2
          select-none font-display
          text-[clamp(12rem,32vw,36rem)]
          italic leading-none
          tracking-[-0.08em]
          text-white/[0.035] lg:block
        "
      >
        Velora.
      </div>

      <div className="
        mx-auto max-w-7xl
        px-6 pt-16 sm:px-10
        lg:pt-24
      ">
        <div className="
          grid gap-12
          sm:grid-cols-2
          lg:grid-cols-[1.6fr_1fr_1fr_1fr]
        ">
          {/* Brand information */}

          <div>
            <BrandLogo
              variant="dark"
              className="w-fit"
            />

            <h2 className="
              mt-7 max-w-xs font-display
              text-3xl leading-tight
            ">
              The art of asking.

              <span className="
                block italic text-rose
              ">
                The beauty of connecting.
              </span>
            </h2>

            <p className="
              mt-5 max-w-xs text-sm
              leading-relaxed text-white/65
            ">
              A creative workspace for building
              meaningful forms and beautiful
              digital experiences.
            </p>

            <span className="
              mt-6 inline-flex items-center gap-2
              rounded-full border border-white/10
              bg-white/5 px-4 py-2
              text-xs text-blush
            ">
              <Sparkles size={13} />
              Made for curious minds
            </span>
          </div>

          {/* Navigation groups */}

          {footerGroups.map((group) => (
            <nav
              key={group.title}
              aria-label={`${group.title} footer navigation`}
            >
              <h3 className="
                mb-6 text-sm font-semibold
                text-white
              ">
                {group.title}
              </h3>

              <ul className="space-y-4">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="
                        group inline-flex items-center
                        gap-1 text-sm text-white/65
                        transition-colors
                        hover:text-white
                        motion-reduce:transition-none
                      "
                    >
                      {link.label}

                      <ArrowUpRight
                        size={13}
                        aria-hidden="true"
                        className="
                          opacity-0 transition-opacity
                          group-hover:opacity-100
                          group-focus-visible:opacity-100
                          motion-reduce:transition-none
                        "
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Footer bottom */}

        <div className="
          mt-16 flex flex-col
          items-center justify-between
          gap-4 border-t border-white/10
          py-7 text-center text-xs
          text-white/60 sm:flex-row
          sm:text-left
        ">
          <p>
            © {currentYear} Velora.
            All rights reserved.
          </p>

          <p className="flex items-center gap-2">
            Designed with intention.

            <Heart
              size={13}
              className="fill-rose text-rose"
              aria-hidden="true"
            />
          </p>

          <Link
            href="/#home"
            className="
              inline-flex items-center gap-1
              transition-colors hover:text-white
            "
          >
            Back to top
            <ArrowUpRight size={13} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
