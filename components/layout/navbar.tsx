
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import { motion, useReducedMotion } from "motion/react";

import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

import { BrandLogo } from "./brand-logo";
import { buttonVariants } from "@/components/ui/button";
import {
  navigation,
  productNavigation,
} from "@/config/navigation";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [productOpen, setProductOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navbarRef = useRef<HTMLElement>(null);
  const productButtonRef = useRef<HTMLButtonElement>(null);
  const mobileButtonRef = useRef<HTMLButtonElement>(null);

  const reduceMotion = useReducedMotion();

  function closeMenus() {
    setProductOpen(false);
    setMobileOpen(false);
  }

  useEffect(() => {
    function handleOutsideClick(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !navbarRef.current?.contains(event.target)
      ) {
        setProductOpen(false);
        setMobileOpen(false);
      }
    }

    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );
    };
  }, []);

  function handleEscape(
    event: React.KeyboardEvent<HTMLElement>
  ) {
    if (event.key !== "Escape") return;

    if (productOpen) {
      setProductOpen(false);
      productButtonRef.current?.focus();
    }

    if (mobileOpen) {
      setMobileOpen(false);
      mobileButtonRef.current?.focus();
    }
  }

  return (
    <header
      ref={navbarRef}
      onKeyDown={handleEscape}
      className="fixed inset-x-0 top-4 z-50 px-4"
    >
      <nav
        aria-label="Main navigation"
        className="
          relative mx-auto flex h-[72px] max-w-7xl
          items-center justify-between gap-4
          rounded-full border border-white/60
          bg-background/80 p-2
          shadow-[0_8px_40px_rgba(128,38,60,0.12)]
          backdrop-blur-xl
        "
      >
        {/* Brand */}

        <div className="
          rounded-full bg-linear-to-br
          from-burgundy to-wine px-5 py-3
        ">
          <BrandLogo variant="dark" />
        </div>

        {/* Desktop navigation */}

        <div className="hidden items-center gap-1 lg:flex">
          <div className="relative">
            <button
              ref={productButtonRef}
              type="button"
              aria-expanded={productOpen}
              aria-controls="product-navigation"
              onClick={() => setProductOpen(!productOpen)}
              className={cn(
                "flex items-center gap-1 rounded-full px-5 py-3 text-sm font-medium",
                "hover:bg-secondary",
                productOpen && "bg-secondary text-primary"
              )}
            >
              Product

              <ChevronDown
                size={15}
                className={cn(
                  "transition-transform motion-reduce:transition-none",
                  productOpen && "rotate-180"
                )}
              />
            </button>

            <div
              id="product-navigation"
              hidden={!productOpen}
            >
              {productOpen && (
                <motion.div
                  initial={{
                    opacity: reduceMotion ? 1 : 0,
                    y: reduceMotion ? 0 : 10,
                  }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.2,
                  }}
                  className="
                    absolute left-0 top-[calc(100%+16px)]
                    w-80 rounded-3xl border border-border
                    bg-surface p-3 shadow-xl
                  "
                >
                  {productNavigation.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeMenus}
                      className="
                        group block rounded-2xl p-4
                        hover:bg-secondary
                      "
                    >
                      <div className="
                        flex items-center justify-between
                        font-medium text-primary
                      ">
                        {item.label}
                        <ArrowUpRight size={16} />
                      </div>

                      <p className="mt-1 text-sm text-muted">
                        {item.description}
                      </p>
                    </Link>
                  ))}
                </motion.div>
              )}
            </div>
          </div>

          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={closeMenus}
              className="
                rounded-full px-5 py-3
                text-sm font-medium
                transition-colors hover:bg-secondary
              "
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Desktop actions */}

        <div className="hidden items-center gap-2 lg:flex">
          <Link
            href="/login"
            className={buttonVariants({
              variant: "ghost",
            })}
          >
            Sign in
          </Link>

          <Link
            href="/register"
            className={cn(
              buttonVariants(),
              "bg-linear-to-r from-burgundy to-wine text-white"
            )}
          >
            Start building
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {/* Mobile menu button */}

        <button
          ref={mobileButtonRef}
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          onClick={() => {
            setMobileOpen(!mobileOpen);
            setProductOpen(false);
          }}
          className={cn(
            buttonVariants({
              variant: "secondary",
              size: "icon",
            }),
            "mr-2 lg:hidden"
          )}
        >
          {mobileOpen ? <X /> : <Menu />}
        </button>

        {/* Mobile navigation */}

        <div
          id="mobile-navigation"
          hidden={!mobileOpen}
          className="lg:hidden"
        >
          {mobileOpen && (
            <motion.div
              initial={{
                opacity: reduceMotion ? 1 : 0,
                y: reduceMotion ? 0 : -10,
              }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.2,
              }}
              className="
                absolute inset-x-0 top-[calc(100%+12px)]
                max-h-[75dvh] overflow-y-auto
                rounded-3xl border border-border
                bg-surface p-5 shadow-xl
              "
            >
              <p className="
                mb-2 px-3 text-xs font-semibold
                uppercase tracking-widest text-muted
              ">
                Product
              </p>

              {[...productNavigation, ...navigation].map(
                (item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMenus}
                    className="
                      block rounded-xl px-3 py-3
                      font-medium hover:bg-secondary
                    "
                  >
                    {item.label}
                  </Link>
                )
              )}

              <div className="
                mt-4 flex flex-col gap-3
                border-t border-border pt-4
              ">
                <Link
                  href="/login"
                  onClick={closeMenus}
                  className={buttonVariants({
                    variant: "outline",
                  })}
                >
                  Sign in
                </Link>

                <Link
                  href="/register"
                  onClick={closeMenus}
                  className={buttonVariants()}
                >
                  Start building
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </motion.div>
          )}
        </div>
      </nav>
    </header>
  );
}
