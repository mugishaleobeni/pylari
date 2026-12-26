"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Globe,
  Code2,
  Smartphone,
  Monitor,
  BrainCircuit,
  Workflow,
  Cloud,
  PenTool,
  Check,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ChevronDown,
} from "lucide-react";
import { PYLARIX_SERVICES, ServiceIconKey } from "@/data/services";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const AUTO_INTERVAL_MS = 5500;
const WHATSAPP_BASE = "https://wa.me/250781963981";

function renderServiceIcon(iconKey: ServiceIconKey, className = "h-5 w-5") {
  switch (iconKey) {
    case "web":
      return <Globe className={className} />;
    case "software":
      return <Code2 className={className} />;
    case "mobile":
      return <Smartphone className={className} />;
    case "desktop":
      return <Monitor className={className} />;
    case "ai":
      return <BrainCircuit className={className} />;
    case "automation":
      return <Workflow className={className} />;
    case "cloud":
      return <Cloud className={className} />;
    case "design":
      return <PenTool className={className} />;
  }
}

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  // Track desktop breakpoint so mobile accordion never auto-jumps under user's thumb
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Track viewport visibility so zero timers or animations run when off-screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const shouldAutoPlay =
    isDesktop && isInView && !prefersReduced && !isPaused && !isHovered;

  // Smooth desktop-only in-viewport auto-cycling 01 -> 08
  useEffect(() => {
    if (!shouldAutoPlay) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PYLARIX_SERVICES.length);
    }, AUTO_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [shouldAutoPlay]);

  const activeService = PYLARIX_SERVICES[activeIndex];
  const whatsappHref = `${WHATSAPP_BASE}?text=${encodeURIComponent(
    `Hello Pylarix, I would like to discuss ${activeService.title}.`
  )}`;

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + PYLARIX_SERVICES.length) % PYLARIX_SERVICES.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % PYLARIX_SERVICES.length);
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      aria-label="Pylarix Services"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center px-4 py-24 sm:px-6 lg:px-10"
    >
      <div className="mx-auto w-full max-w-6xl">
        {/* Section Heading (Animated on Scroll via AOS) */}
        <div
          data-aos="fade-up"
          className="mb-10 flex flex-col items-center text-center sm:mb-12"
        >
          <span className="inline-flex items-center rounded-full border border-crisp/25 bg-crisp/12 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-crisp backdrop-blur-md">
            What We Build
          </span>
          <h2 className="mt-3.5 font-sans text-3xl font-semibold tracking-tight text-crisp drop-shadow-[0_6px_24px_rgba(10,20,52,0.42)] sm:text-4xl lg:text-[44px]">
            Services Built Around Your Business
          </h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-crisp/80 sm:text-[16px]">
            Eight specialized engineering and design disciplines — select any
            service to explore its capabilities.
          </p>
        </div>

        {/* ============================================================ */}
        {/* DESKTOP INTERACTIVE SPLIT SHOWCASE (lg+) — ZERO LAYOUT SHIFT */}
        {/* ============================================================ */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="hidden grid-cols-12 items-stretch gap-6 lg:grid"
        >
          {/* Left Frosted Service Index Rail (01 -> 08) — Pure CSS zero-reflow */}
          <div
            data-aos="fade-right"
            data-aos-delay="80"
            className="glass-hub-panel col-span-5 flex flex-col justify-center rounded-[28px] p-4"
          >
            <div className="flex flex-col gap-1">
              {PYLARIX_SERVICES.map((service, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-current={isActive ? "true" : undefined}
                    className={`group relative flex w-full items-center gap-3.5 overflow-hidden rounded-2xl border px-4 py-3 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp ${
                      isActive
                        ? "border-crisp/25 bg-crisp/14 text-crisp shadow-[inset_0_1px_0_rgba(255,255,255,0.28)]"
                        : "border-transparent bg-transparent text-crisp/70 hover:bg-crisp/[0.06] hover:text-crisp"
                    }`}
                  >
                    <span
                      className={`font-sans text-xs font-semibold tabular-nums tracking-wider ${
                        isActive ? "text-crisp" : "text-silver/70"
                      }`}
                    >
                      {service.number}
                    </span>

                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border transition-colors duration-200 ${
                        isActive
                          ? "border-crisp/30 bg-cobalt text-crisp shadow-sm"
                          : "border-crisp/15 bg-crisp/[0.06] text-silver group-hover:text-crisp"
                      }`}
                    >
                      {renderServiceIcon(service.iconKey, "h-4 w-4 stroke-[1.8]")}
                    </span>

                    <span className="flex-1 truncate text-[14px] font-medium">
                      {service.shortTitle}
                    </span>

                    <span
                      className={`h-1.5 w-1.5 shrink-0 rounded-full transition-opacity duration-200 ${
                        isActive
                          ? "bg-crisp opacity-100 shadow-[0_0_8px_rgba(255,255,255,0.9)]"
                          : "bg-crisp opacity-0"
                      }`}
                    />

                    {/* GPU-composited progress bar along active item bottom edge */}
                    {isActive && shouldAutoPlay && (
                      <motion.span
                        key={`progress-${activeIndex}`}
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{
                          duration: AUTO_INTERVAL_MS / 1000,
                          ease: "linear",
                        }}
                        style={{ transformOrigin: "left" }}
                        className="pointer-events-none absolute inset-x-3 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-cobalt-bright via-crisp to-crisp will-change-transform"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Frosted & Liquid Glass Detail Stage — Fixed Height (Zero Heartbeat) */}
          <div
            data-aos="fade-left"
            data-aos-delay="140"
            className="glass-hub-panel relative col-span-7 flex flex-col justify-between overflow-hidden rounded-[28px] p-8 xl:p-10"
          >
            {/* Top Status Row */}
            <div className="flex items-center justify-between border-b border-crisp/15 pb-5">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-crisp/30 bg-gradient-to-br from-[#527FF2] via-cobalt to-[#1A316E] text-crisp shadow-lg">
                  {renderServiceIcon(
                    activeService.iconKey,
                    "h-6 w-6 stroke-[1.75]"
                  )}
                </div>
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-silver">
                    Service {activeService.number} of 08
                  </span>
                  <p className="text-xs text-crisp/65">
                    {shouldAutoPlay
                      ? "Auto-cycling smoothly"
                      : isHovered
                        ? "Paused while inspecting"
                        : "Paused"}
                  </p>
                </div>
              </div>

              {/* Playback & Step Controls */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setIsPaused((prev) => !prev)}
                  aria-label={
                    isPaused ? "Resume auto-cycling" : "Pause auto-cycling"
                  }
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-crisp/20 bg-crisp/10 text-crisp transition-colors hover:bg-crisp/20 active:scale-[0.95] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp"
                >
                  {isPaused ? (
                    <Play className="h-3.5 w-3.5" />
                  ) : (
                    <Pause className="h-3.5 w-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous service"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-crisp/20 bg-crisp/10 text-crisp transition-colors hover:bg-crisp/20 active:scale-[0.95] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next service"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-crisp/20 bg-crisp/10 text-crisp transition-colors hover:bg-crisp/20 active:scale-[0.95] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Locked-Height Cross-Fade Stage (Zero vertical reflow across all 8 services) */}
            <div className="relative min-h-[395px] overflow-hidden py-7">
              <AnimatePresence initial={false} mode="popLayout">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: EASE_OUT }}
                  className="w-full will-change-transform"
                >
                  <h3 className="font-sans text-3xl font-semibold tracking-tight text-crisp xl:text-[34px]">
                    {activeService.number}. {activeService.title}
                  </h3>

                  <p className="mt-4 max-w-[54ch] text-[15.5px] leading-[1.7] text-crisp/85">
                    {activeService.description}
                  </p>

                  {/* Capabilities Grid */}
                  <div className="mt-7">
                    <p className="mb-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-silver">
                      Core Capabilities
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      {activeService.capabilities.map((cap) => (
                        <div
                          key={cap}
                          className="flex items-center gap-2.5 rounded-2xl border border-crisp/14 bg-crisp/[0.06] px-4 py-3 text-[13.5px] font-medium text-crisp/95"
                        >
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cobalt text-crisp">
                            <Check className="h-3 w-3 stroke-[2.5]" />
                          </span>
                          <span>{cap}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Action Bar */}
            <div className="flex items-center justify-between border-t border-crisp/15 pt-5">
              <div className="flex items-center gap-1.5">
                {PYLARIX_SERVICES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Select service ${s.number}: ${s.title}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === activeIndex
                        ? "w-7 bg-crisp"
                        : "w-1.5 bg-crisp/30 hover:bg-crisp/60"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2.5">
                <Link
                  href={`/services/${activeService.slug}`}
                  className="glass-pill inline-flex min-h-[42px] items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-medium text-crisp transition-all active:scale-[0.97]"
                >
                  <span>Full Guide</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-crisp px-5 py-2.5 text-[13.5px] font-semibold text-navy shadow-[0_12px_26px_-8px_rgba(8,16,44,0.5)] transition-all duration-150 hover:bg-alabaster active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight className="h-4 w-4 stroke-[2]" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* MOBILE & TABLET MANUAL ACCORDION (< lg) — NEVER AUTO-JUMPS   */}
        {/* ============================================================ */}
        <div
          data-aos="fade-up"
          data-aos-delay="100"
          className="flex flex-col gap-3 lg:hidden"
        >
          {PYLARIX_SERVICES.map((service, idx) => {
            const isOpen = idx === activeIndex;
            const mobileWa = `${WHATSAPP_BASE}?text=${encodeURIComponent(
              `Hello Pylarix, I would like to discuss ${service.title}.`
            )}`;

            return (
              <div
                key={service.id}
                className="glass-hub-panel overflow-hidden rounded-2xl"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-expanded={isOpen}
                  className="flex min-h-[60px] w-full items-center justify-between gap-3 px-4 py-3.5 text-left"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-semibold tabular-nums text-silver">
                      {service.number}
                    </span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                        isOpen
                          ? "border-crisp/30 bg-cobalt text-crisp"
                          : "border-crisp/15 bg-crisp/10 text-silver"
                      }`}
                    >
                      {renderServiceIcon(service.iconKey, "h-4 w-4")}
                    </span>
                    <span className="text-[15px] font-semibold text-crisp">
                      {service.title}
                    </span>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-silver transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-crisp" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: EASE_OUT }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-crisp/15 px-4 pb-5 pt-4">
                        <p className="text-[14px] leading-relaxed text-crisp/85">
                          {service.description}
                        </p>
                        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {service.capabilities.map((cap) => (
                            <div
                              key={cap}
                              className="flex items-center gap-2 rounded-xl border border-crisp/12 bg-crisp/[0.06] px-3 py-2 text-[13px] text-crisp/95"
                            >
                              <Check className="h-3.5 w-3.5 shrink-0 text-cobalt-bright" />
                              <span>{cap}</span>
                            </div>
                          ))}
                        </div>
                        <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                          <a
                            href={mobileWa}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-crisp px-4 py-2.5 text-[13.5px] font-semibold text-navy"
                          >
                            <span>Let&apos;s Talk</span>
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                          <Link
                            href={`/services/${service.slug}`}
                            className="glass-pill inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-[13.5px] font-medium text-crisp"
                          >
                            <span>Full Guide</span>
                            <ArrowUpRight className="h-4 w-4" />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
