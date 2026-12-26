"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const FOUNDERS = [
  {
    initials: "ML",
    name: "Mugisha Leobeni",
    role: "Co-Founder",
    bio: "Passionate about software engineering, artificial intelligence, application development, and solving real-world problems through technology.",
  },
  {
    initials: "NK",
    name: "Nishimwe Samuel Kleber",
    role: "Co-Founder",
    bio: "Shares the vision, leadership, and responsibility of building Pylarix, contributing to its development, strategic direction, and growth.",
  },
] as const;

export function AboutSection() {
  return (
    <section
      id="about"
      aria-label="The People Behind Pylarix"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center px-4 py-24 sm:px-6 lg:px-10"
    >
      <div className="mx-auto w-full max-w-5xl">
        {/* Section Header */}
        <div data-aos="fade-up" className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-crisp/25 bg-crisp/12 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-crisp backdrop-blur-md">
            About Pylarix
          </span>
          <h2 className="mt-4 font-sans text-3xl font-semibold tracking-tight text-crisp drop-shadow-[0_6px_24px_rgba(10,20,52,0.42)] sm:text-4xl lg:text-[46px]">
            The People Behind Pylarix
          </h2>
          <p className="mt-5 text-[15.5px] leading-[1.72] text-crisp/88 sm:text-[17px]">
            Pylarix was founded through a shared vision between{" "}
            <strong className="font-semibold text-crisp">
              Mugisha Leobeni and Nishimwe Samuel Kleber
            </strong>
            . Together, we lead the company, shape its direction, make
            decisions, and work towards building meaningful technology
            solutions.
          </p>
          <p className="mt-3.5 text-[15px] leading-[1.7] text-crisp/78 sm:text-[16px]">
            We believe that great things are built through collaboration, shared
            responsibility, and a common commitment to innovation.
          </p>
        </div>

        {/* Equal 2-Column Co-Founder Frosted Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {FOUNDERS.map((founder, idx) => (
            <div
              key={founder.name}
              data-aos="fade-up"
              data-aos-delay={idx === 0 ? "80" : "160"}
              className="glass-hub-panel flex flex-col justify-between rounded-[28px] p-7 sm:p-9"
            >
              <div>
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-crisp/30 bg-gradient-to-br from-[#527FF2] via-cobalt to-[#1A316E] text-lg font-semibold tracking-wider text-crisp shadow-lg">
                    {founder.initials}
                  </div>
                  <div>
                    <h3 className="font-sans text-xl font-semibold tracking-tight text-crisp sm:text-2xl">
                      {founder.name}
                    </h3>
                    <p className="mt-0.5 text-[13px] font-semibold uppercase tracking-[0.14em] text-silver">
                      {founder.role}
                    </p>
                  </div>
                </div>

                <p className="mt-6 text-[15px] leading-[1.72] text-crisp/85">
                  {founder.bio}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Partnership Philosophy + Get in Touch Closing Card */}
        <div
          data-aos="fade-up"
          data-aos-delay="200"
          className="glass-hub-panel mt-6 overflow-hidden rounded-[30px]"
        >
          {/* Building Pylarix Together */}
          <div className="px-7 py-8 text-center sm:px-12 sm:py-10">
            <h3 className="font-sans text-2xl font-semibold tracking-tight text-crisp sm:text-[28px]">
              Building Pylarix Together
            </h3>
            <p className="mx-auto mt-4 max-w-[64ch] text-[15px] leading-[1.72] text-crisp/85 sm:text-[16px]">
              We work together as equal leaders, sharing authority,
              responsibility, ideas, and decisions. Our partnership is built on
              mutual respect and a common ambition: to create technology that
              delivers meaningful solutions.
            </p>
            <p className="mt-6 font-sans text-base font-semibold tracking-[-0.01em] text-crisp sm:text-lg">
              Two Founders. One Vision. Building Solutions Together.
            </p>
          </div>

          {/* Get in Touch Footer Band */}
          <div className="flex flex-col items-center justify-between gap-5 border-t border-crisp/15 bg-crisp/[0.04] px-7 py-7 text-center sm:flex-row sm:px-12 sm:text-left">
            <div>
              <h4 className="font-sans text-xl font-semibold text-crisp">
                Get in Touch
              </h4>
              <p className="mt-1 text-[14.5px] text-crisp/80">
                Have an idea, a project, or a business challenge? We&apos;d love
                to hear from you.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-crisp px-7 py-3.5 text-[14px] font-semibold text-navy shadow-[0_14px_30px_-10px_rgba(8,16,44,0.55)] transition-all duration-150 hover:bg-alabaster active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-crisp"
            >
              <span>Contact Us</span>
              <ArrowUpRight className="h-4 w-4 stroke-[2]" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

