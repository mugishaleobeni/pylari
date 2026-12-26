"use client";

import React from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { FrostedBlockReveal } from "@/components/ui/FrostedBlockReveal";

const WHATSAPP_URL = "https://wa.me/250781963981";

export function WordHeroSection() {
  return (
    <section
      id="home"
      aria-label="Pylarix Hero"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center bg-transparent px-5 pb-16 pt-28 text-center sm:px-8 lg:px-12"
    >
      <div className="mx-auto flex max-w-4xl flex-col items-center">
        {/* Monumental Pure-Word Display Headline with Blurred Frosted-Glass Block Reveal + AOS */}
        <h1
          data-aos="fade-up"
          data-aos-delay="50"
          className="flex max-w-full flex-col items-center font-sans text-[34px] font-semibold leading-[1.08] tracking-[-0.03em] text-crisp drop-shadow-[0_10px_32px_rgba(10,20,52,0.42)] min-[400px]:text-[40px] sm:text-[64px] lg:text-[82px]"
        >
          <FrostedBlockReveal delay={0.08}>
            Beyond Technology.
          </FrostedBlockReveal>
          <FrostedBlockReveal delay={0.28} className="mt-1">
            Solution Matters.
          </FrostedBlockReveal>
        </h1>

        {/* Supporting Statement with Blurred Frosted-Glass Block Reveal + AOS */}
        <div
          data-aos="fade-up"
          data-aos-delay="220"
          className="mt-6 max-w-[62ch]"
        >
          <FrostedBlockReveal delay={0.48} className="rounded-2xl px-3 py-1.5">
            <p className="font-sans text-[15.5px] font-normal leading-[1.68] text-crisp/88 sm:text-[17.5px]">
              We turn ideas into digital solutions that move businesses forward.
              Pylarix builds websites, mobile applications, custom software, and
              AI-powered solutions that solve real business challenges and help
              businesses grow.
            </p>
          </FrostedBlockReveal>
        </div>

        {/* Clean Dual Action Pills with AOS */}
        <div
          data-aos="fade-up"
          data-aos-delay="380"
          className="mt-9 flex w-full max-w-xs flex-col items-stretch justify-center gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:gap-3.5"
        >
          <a
            href="#services"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-crisp px-6 py-3.5 text-[14px] font-semibold text-navy shadow-[0_14px_30px_-10px_rgba(8,16,44,0.55)] transition-all duration-150 hover:bg-alabaster active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp"
          >
            <span>Explore Services</span>
            <ArrowDown className="h-4 w-4 stroke-[2]" />
          </a>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-pill inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[14px] font-semibold text-crisp transition-all duration-150 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="h-4 w-4 stroke-[2]" />
          </a>
        </div>
      </div>
    </section>
  );
}
