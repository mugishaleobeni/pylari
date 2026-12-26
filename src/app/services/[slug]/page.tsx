import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, Globe2, MapPin } from "lucide-react";
import { PYLARIX_SERVICES, getServiceBySlug } from "@/data/services";
import { SITE_URL } from "@/lib/seo";

const WHATSAPP_BASE = "https://wa.me/250781963981";

export function generateStaticParams() {
  return PYLARIX_SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      title: `${service.seoTitle} | Pylarix`,
      description: service.seoDescription,
      url: `${SITE_URL}/services/${service.slug}`,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const whatsappHref = `${WHATSAPP_BASE}?text=${encodeURIComponent(
    `Hello Pylarix, I would like to discuss ${service.title}.`
  )}`;

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.seoDescription,
    provider: {
      "@type": "Organization",
      name: "Pylarix",
      url: SITE_URL,
    },
    areaServed: ["Rwanda", "Worldwide"],
    url: `${SITE_URL}/services/${service.slug}`,
  };

  return (
    <article className="relative mx-auto max-w-5xl px-4 pb-24 pt-28 sm:px-6 lg:px-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      {/* Breadcrumb Back */}
      <Link
        href="/services"
        className="inline-flex min-h-[44px] items-center gap-2 text-[13.5px] font-medium text-silver transition-colors hover:text-crisp"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>All Services</span>
      </Link>

      {/* Main Frosted Service Hero Card */}
      <div className="glass-hub-panel mt-4 rounded-[28px] p-6 sm:p-10">
        <span className="inline-flex items-center rounded-full border border-crisp/25 bg-crisp/12 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-silver">
          Service {service.number} · Pylarix
        </span>

        <h1 className="mt-4 font-sans text-3xl font-semibold leading-tight tracking-tight text-crisp sm:text-5xl">
          {service.title}
        </h1>

        <p className="mt-4 max-w-[62ch] text-[15.5px] leading-[1.7] text-crisp/85 sm:text-[17px]">
          {service.description}
        </p>

        {/* Capabilities */}
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {service.capabilities.map((cap) => (
            <div
              key={cap}
              className="flex items-center gap-3 rounded-2xl border border-crisp/15 bg-crisp/[0.06] px-4 py-3.5 text-[14px] font-medium text-crisp"
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cobalt text-crisp">
                <Check className="h-3 w-3 stroke-[2.5]" />
              </span>
              <span>{cap}</span>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-crisp px-6 py-3 text-[14px] font-semibold text-navy shadow-lg transition-all hover:bg-alabaster active:scale-[0.98]"
          >
            <span>Discuss on WhatsApp</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <Link
            href="/contact"
            className="glass-pill inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 py-3 text-[14px] font-semibold text-crisp transition-all active:scale-[0.98]"
          >
            <span>Contact Page</span>
          </Link>
        </div>
      </div>

      {/* Rwanda & International Remote Collaboration Blocks */}
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="glass-hub-panel rounded-[26px] p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-cobalt text-crisp">
              <MapPin className="h-5 w-5" />
            </span>
            <h2 className="font-sans text-lg font-semibold text-crisp sm:text-xl">
              In Kigali &amp; Across Rwanda
            </h2>
          </div>
          <p className="mt-4 text-[14.5px] leading-[1.72] text-crisp/85">
            {service.rwandaFocus}
          </p>
        </div>

        <div className="glass-hub-panel rounded-[26px] p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-crisp/20 bg-navy text-crisp">
              <Globe2 className="h-5 w-5" />
            </span>
            <h2 className="font-sans text-lg font-semibold text-crisp sm:text-xl">
              International Remote Delivery
            </h2>
          </div>
          <p className="mt-4 text-[14.5px] leading-[1.72] text-crisp/85">
            {service.globalFocus}
          </p>
        </div>
      </div>

      {/* 4-Step Delivery Process */}
      <div className="glass-hub-panel mt-6 rounded-[28px] p-6 sm:p-8">
        <h2 className="font-sans text-xl font-semibold text-crisp sm:text-2xl">
          How Pylarix Delivers {service.shortTitle}
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {service.processSteps.map((item, i) => (
            <div
              key={item.step}
              className="rounded-2xl border border-crisp/15 bg-crisp/[0.05] p-5"
            >
              <span className="text-xs font-semibold tabular-nums tracking-wider text-silver">
                0{i + 1}
              </span>
              <h3 className="mt-1.5 text-[16px] font-semibold text-crisp">
                {item.step}
              </h3>
              <p className="mt-1.5 text-[14px] leading-relaxed text-crisp/80">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
