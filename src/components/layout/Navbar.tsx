"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { PylarixMark } from "@/components/brand/PylarixMark";

const NAV_LINKS = [
  { label: "Home", href: "/#home", sectionId: "home" },
  { label: "Services", href: "/#services", sectionId: "services" },
  { label: "Products", href: "/#products", sectionId: "products" },
  { label: "About", href: "/#about", sectionId: "about" },
] as const;

const EASE_OUT_QUART = [0.23, 1, 0.32, 1] as const;
const WHATSAPP_URL = "https://wa.me/250781963981";

export function Navbar() {
  const pathname = usePathname();
  const [activeLabel, setActiveLabel] = useState<string>(
    pathname === "/products"
      ? "Products"
      : pathname === "/services"
        ? "Services"
        : pathname === "/about"
          ? "About"
          : pathname === "/contact"
            ? ""
            : "Home"
  );
  const [mobileOpen, setMobileOpen] = useState(false);

  // Sync active item with dedicated routes OR live scroll-spy on Home ("/")
  useEffect(() => {
    if (pathname === "/products") {
      setActiveLabel("Products");
      return;
    }
    if (pathname === "/services") {
      setActiveLabel("Services");
      return;
    }
    if (pathname === "/about") {
      setActiveLabel("About");
      return;
    }
    if (pathname === "/contact") {
      setActiveLabel("");
      return;
    }
    if (pathname !== "/") return;

    const updateActiveSection = () => {
      const triggerY = window.scrollY + window.innerHeight * 0.38;
      let current: string = "Home";

      for (const item of NAV_LINKS) {
        const el = document.getElementById(item.sectionId);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (triggerY >= top) {
          current = item.label;
        }
      }

      setActiveLabel(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-4 z-40 px-4 sm:top-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Approved Floating Glass Navigation over Fixed SVG Wallpaper */}
        <nav
          aria-label="Primary Navigation"
          className="glass-frosted-nav relative flex h-14 items-center justify-between rounded-2xl px-3.5 sm:h-[60px] sm:px-5"
        >
          {/* Brand Lockup — Iceland Font strictly on PYLARIX */}
          <Link
            href="/#home"
            onClick={() => setActiveLabel("Home")}
            className="group flex items-center gap-2.5 bg-transparent px-2 py-1.5 transition-opacity duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp"
          >
            <PylarixMark
              variant="crisp"
              className="h-6 w-6 transition-transform duration-200 ease-out group-hover:scale-105"
            />
            <span className="font-brand text-[23px] leading-none tracking-[0.14em] text-crisp">
              PYLARIX
            </span>
          </Link>

          {/* Desktop Centered Links — No background box on click/hover/active */}
          <div className="hidden items-center gap-6 md:flex">
            {NAV_LINKS.map((item) => {
              const isActive = activeLabel === item.label;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setActiveLabel(item.label)}
                  className={`relative bg-transparent py-2 text-[14px] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-crisp ${
                    isActive
                      ? "font-semibold text-crisp"
                      : "font-medium text-crisp/60 hover:text-crisp"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Right Action & Mobile Trigger */}
          <div className="flex items-center gap-2">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-xl bg-crisp px-4 py-2 text-[13px] font-semibold text-navy shadow-[0_8px_20px_-6px_rgba(10,20,52,0.45)] transition-all duration-150 hover:bg-alabaster active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp sm:inline-flex"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-3.5 w-3.5 stroke-[2]" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={
                mobileOpen ? "Close navigation menu" : "Open navigation menu"
              }
              className="inline-flex h-10 w-10 items-center justify-center bg-transparent text-crisp transition-opacity duration-150 hover:opacity-80 active:scale-[0.95] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp md:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5 stroke-[1.75]" />
              ) : (
                <Menu className="h-5 w-5 stroke-[1.75]" />
              )}
            </button>
          </div>
        </nav>

        {/* Responsive Frosted Glass Mobile Sheet — No background boxes on link click */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.2, ease: EASE_OUT_QUART }}
              className="glass-frosted-nav mt-2.5 overflow-hidden rounded-2xl !bg-navy/88 p-4 md:hidden"
            >
              <div className="flex flex-col divide-y divide-crisp/10">
                {NAV_LINKS.map((item) => {
                  const isActive = activeLabel === item.label;
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => {
                        setActiveLabel(item.label);
                        setMobileOpen(false);
                      }}
                      className={`flex items-center justify-between bg-transparent py-3.5 text-left text-[15px] transition-colors duration-150 ${
                        isActive
                          ? "font-semibold text-crisp"
                          : "font-medium text-crisp/65 hover:text-crisp"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-crisp" />
                      )}
                    </Link>
                  );
                })}
              </div>

              <div className="mt-3 border-t border-crisp/15 pt-3">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-crisp px-4 py-3 text-sm font-semibold text-navy transition-colors duration-150 hover:bg-alabaster active:scale-[0.98]"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight className="h-4 w-4 stroke-[2]" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
