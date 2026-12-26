import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Insights — Software, AI & Digital Strategy for Rwanda & Global Teams",
  description:
    "Practical technology insights from Pylarix in Kigali, Rwanda covering custom software, offline-capable desktop systems, business automation, and remote global engineering.",
  alternates: {
    canonical: "/insights",
  },
};

const INSIGHTS = [
  {
    tag: "Rwanda Business Tech",
    title:
      "Why Growing Businesses in Kigali Outgrow Spreadsheets — and When to Invest in Custom Software",
    summary:
      "A practical look at the operational turning points where inventory, billing, and multi-staff reporting become faster and safer inside a tailored management system like ExBOS.",
    href: "/services/custom-software-development",
    cta: "Explore Custom Software",
  },
  {
    tag: "Automation & WhatsApp",
    title:
      "Connecting WhatsApp Business, Payments, and Internal Systems Without Manual Copy-Pasting",
    summary:
      "How Rwandan and regional businesses turn everyday WhatsApp conversations into structured order tracking, automated notifications, and reliable management reports.",
    href: "/services/automation-integrations",
    cta: "Explore Automation",
  },
  {
    tag: "Desktop Engineering",
    title:
      "Building Offline-Capable Desktop Software for Uninterrupted Daily Operations",
    summary:
      "Why dependable Windows, macOS, and cross-platform desktop applications remain essential for retail counters, logistics hubs, and high-throughput workflows.",
    href: "/services/desktop-app-development",
    cta: "Explore Desktop Apps",
  },
  {
    tag: "International Collaboration",
    title:
      "Working Remotely with Pylarix: Clear Milestones, Maintainable Code, and Direct Founder Communication",
    summary:
      "How startups and international organizations collaborate remotely with our engineering team in Kigali from initial architecture through cloud deployment.",
    href: "/contact",
    cta: "Start a Conversation",
  },
] as const;

export default function InsightsPage() {
  return (
    <section
      aria-label="Pylarix Insights"
      className="relative mx-auto min-h-[100svh] max-w-5xl px-4 pb-24 pt-28 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center rounded-full border border-crisp/25 bg-crisp/12 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-crisp backdrop-blur-md">
          Pylarix Insights
        </span>
        <h1 className="mt-4 font-sans text-3xl font-semibold tracking-tight text-crisp sm:text-5xl">
          Practical Guides for Growing Businesses
        </h1>
        <p className="mt-4 text-[15.5px] leading-relaxed text-crisp/82 sm:text-[17px]">
          Clear perspectives on software engineering, AI automation, and digital
          systems for businesses in Rwanda and international teams worldwide.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {INSIGHTS.map((article) => (
          <div
            key={article.title}
            className="glass-hub-panel flex flex-col justify-between rounded-[26px] p-6 sm:p-8"
          >
            <div>
              <span className="inline-block rounded-full border border-crisp/20 bg-crisp/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-silver">
                {article.tag}
              </span>
              <h2 className="mt-4 font-sans text-xl font-semibold leading-snug text-crisp">
                {article.title}
              </h2>
              <p className="mt-3 text-[14.5px] leading-relaxed text-crisp/80">
                {article.summary}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-crisp/12">
              <Link
                href={article.href}
                className="inline-flex min-h-[44px] items-center gap-1.5 text-[13.5px] font-semibold text-crisp transition-opacity hover:opacity-80"
              >
                <span>{article.cta}</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

