"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutGrid,
  Search,
  Layers,
  TrendingUp,
  Smartphone,
  Cpu,
  Download,
  Sparkles,
  X,
  ArrowUpRight,
  Check,
} from "lucide-react";
import {
  PRODUCT_HUB_ITEMS,
  ProductHubIconKey,
  ProductHubItem,
  ProductTileTone,
} from "@/data/products-hub";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const WHATSAPP_BASE = "https://wa.me/250781963981";

type HubFilter = "All" | "Proprietary Product" | "Client Solution";

function renderTileIcon(iconKey: ProductHubIconKey, tone: ProductTileTone) {
  const isCrisp = tone === "crisp";
  const primaryColor = isCrisp ? "text-navy" : "text-crisp";
  const iconClass = `h-8 w-8 stroke-[1.7] ${primaryColor}`;

  switch (iconKey) {
    case "exbos":
      return <LayoutGrid className={iconClass} />;
    case "ai-finder":
      return <Search className={iconClass} />;
    case "web-3d":
      return <Layers className={iconClass} />;
    case "erp":
      return <TrendingUp className={iconClass} />;
    case "mobile":
      return <Smartphone className={iconClass} />;
    case "ai-agents":
      return <Cpu className={iconClass} />;
    case "zee-downloader":
      return <Download className={iconClass} />;
  }
}

function renderTileVisual(item: ProductHubItem, isModal = false) {
  if (item.logoSrc) {
    const isCrispLogo = item.tone === "crisp";
    return (
      <>
        {/* Authentic Apple App-Icon Top Glass Sheen */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-1/2 rounded-t-[22px] bg-gradient-to-b ${
            isCrispLogo
              ? "from-crisp/40 via-crisp/10 to-transparent"
              : "from-crisp/22 via-crisp/6 to-transparent"
          }`}
        />
        <img
          src={item.logoSrc}
          alt={`${item.name} logo`}
          draggable={false}
          className={`relative z-10 h-full w-full object-contain ${
            isCrispLogo
              ? isModal
                ? "p-1.5"
                : "p-2"
              : `drop-shadow-[0_4px_10px_rgba(4,12,36,0.55)] ${
                  isModal ? "p-2.5" : "p-3"
                }`
          }`}
        />
      </>
    );
  }
  return renderTileIcon(item.iconKey, item.tone);
}

function getTileToneClass(tone: ProductTileTone, hasLogo = false) {
  switch (tone) {
    case "cobalt":
      return "bg-gradient-to-br from-[#527FF2] via-cobalt to-[#1A316E] border-crisp/30";
    case "navy":
      return "bg-gradient-to-br from-[#273F7D] to-navy border-crisp/25";
    case "crisp":
      return hasLogo
        ? "bg-crisp border-crisp/85"
        : "bg-gradient-to-br from-crisp via-[#EAF0F9] to-silver border-crisp/75";
    case "glass-blue":
      return "bg-gradient-to-br from-[#6893FF] to-cobalt border-crisp/30";
  }
}

export function ProductsHubSection() {
  const [activeFilter, setActiveFilter] = useState<HubFilter>("All");
  const [selectedItem, setSelectedItem] = useState<ProductHubItem | null>(null);

  const visibleItems =
    activeFilter === "All"
      ? PRODUCT_HUB_ITEMS
      : PRODUCT_HUB_ITEMS.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedItem(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedItem]);

  return (
    <section
      id="products"
      aria-label="Pylarix Products and Solutions"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center px-4 pb-20 pt-28 sm:px-6 lg:px-10"
    >
      {/* Centered Heading */}
      <div data-aos="fade-up" className="mb-7 text-center">
        <span className="inline-flex items-center rounded-full border border-crisp/25 bg-crisp/12 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-crisp backdrop-blur-md">
          Pylarix Ecosystem
        </span>
        <h2 className="mt-3 font-sans text-3xl font-bold tracking-tight text-crisp drop-shadow-[0_6px_24px_rgba(10,20,52,0.4)] sm:text-4xl lg:text-[42px]">
          Products &amp; Solutions
        </h2>
      </div>

      {/* Centered Frosted & Liquid Glass Products Hub Container */}
      <div
        data-aos="fade-up"
        data-aos-delay="100"
        className="glass-hub-panel w-full max-w-[980px] rounded-[30px] px-5 py-8 sm:px-9 sm:py-10 lg:px-11 lg:py-11"
      >
        <motion.div
          layout
          className="flex flex-wrap items-start justify-center gap-x-7 gap-y-8 sm:gap-x-10"
        >
          {visibleItems.map((item) => (
            <motion.button
              key={item.id}
              layout
              type="button"
              onClick={() => setSelectedItem(item)}
              whileHover={{ y: -4, scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="group flex w-[116px] flex-col items-center text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-crisp sm:w-[126px]"
            >
              {/* Glossy Squircle Icon Tile */}
              <div
                className={`relative flex h-[78px] w-[78px] items-center justify-center overflow-hidden rounded-[22px] border shadow-[inset_0_1px_1px_rgba(255,255,255,0.48),0_16px_28px_-10px_rgba(8,16,44,0.58)] transition-shadow duration-200 group-hover:shadow-[inset_0_1px_2px_rgba(255,255,255,0.65),0_20px_34px_-10px_rgba(8,16,44,0.72)] sm:h-[82px] sm:w-[82px] ${getTileToneClass(
                  item.tone,
                  Boolean(item.logoSrc)
                )}`}
              >
                {renderTileVisual(item)}
              </div>

              <span className="mt-2.5 text-[13px] font-semibold tracking-[-0.01em] text-crisp">
                {item.name}
              </span>
              <span className="mt-0.5 text-[10.5px] font-medium text-silver/85">
                {item.subtitle}
              </span>
            </motion.button>
          ))}
        </motion.div>
      </div>

      {/* Bottom Frosted Pill Filter Bar */}
      <div
        data-aos="fade-up"
        data-aos-delay="180"
        className="mt-7 flex flex-wrap items-center justify-center gap-2"
      >
        {(["All", "Proprietary Product", "Client Solution"] as const).map(
          (filter) => {
            const active = activeFilter === filter;
            const label =
              filter === "All"
                ? "All Products"
                : filter === "Proprietary Product"
                  ? "Proprietary Products"
                  : "Client Solutions";
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold transition-all duration-150 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp ${
                  active
                    ? "bg-crisp text-navy shadow-[0_12px_28px_-8px_rgba(8,16,44,0.55)]"
                    : "glass-pill text-crisp"
                }`}
              >
                {filter === "All" && <Sparkles className="h-3.5 w-3.5" />}
                <span>{label}</span>
              </button>
            );
          }
        )}
      </div>

      {/* Interactive Frosted-Glass Product Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-navy/55 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="hub-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.24, ease: EASE_OUT }}
              onClick={(e) => e.stopPropagation()}
              className="glass-hub-panel relative w-full max-w-lg rounded-3xl p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close product details"
                className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-crisp/20 bg-crisp/10 text-crisp transition-colors hover:bg-crisp/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-4">
                <div
                  className={`relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border shadow-lg ${getTileToneClass(
                    selectedItem.tone,
                    Boolean(selectedItem.logoSrc)
                  )}`}
                >
                  {renderTileVisual(selectedItem, true)}
                </div>
                <div>
                  <span className="inline-block rounded-full border border-crisp/20 bg-crisp/10 px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-silver">
                    {selectedItem.category}
                  </span>
                  <h3
                    id="hub-modal-title"
                    className="mt-1 font-sans text-2xl font-bold text-crisp"
                  >
                    {selectedItem.name}
                  </h3>
                </div>
              </div>

              <p className="mt-5 text-[14.5px] leading-relaxed text-crisp/85">
                {selectedItem.summary}
              </p>

              <div className="mt-6 space-y-2.5 border-t border-crisp/15 pt-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-silver">
                  Key Capabilities &amp; Deliverables
                </p>
                {selectedItem.deliverables.map((line) => (
                  <div
                    key={line}
                    className="flex items-center gap-2.5 text-[13.5px] text-crisp/90"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cobalt/80 text-crisp">
                      <Check className="h-3 w-3 stroke-[2.5]" />
                    </span>
                    <span>{line}</span>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  className="min-h-[44px] rounded-xl border border-crisp/20 bg-crisp/10 px-4 py-2.5 text-[13px] font-medium text-crisp transition-colors hover:bg-crisp/18"
                >
                  Close
                </button>
                {(selectedItem.id === "exbos" ||
                  selectedItem.id === "zee-downloader") && (
                  <Link
                    href={`/products/${selectedItem.id}`}
                    onClick={() => setSelectedItem(null)}
                    className="glass-pill inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-4 py-2.5 text-[13px] font-medium text-crisp"
                  >
                    <span>Product Page</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                )}
                <a
                  href={`${WHATSAPP_BASE}?text=${encodeURIComponent(
                    `Hello Pylarix, I would like to learn more about ${selectedItem.name}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-crisp px-5 py-2.5 text-[13px] font-semibold text-navy shadow-lg transition-transform hover:bg-alabaster active:scale-[0.97]"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight className="h-4 w-4 stroke-[2]" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

