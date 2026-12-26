import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, Sparkles } from "lucide-react";
import {
  DEDICATED_PRODUCT_PAGES,
  getProductPageBySlug,
} from "@/data/product-pages";
import { SITE_URL } from "@/lib/seo";

const WHATSAPP_BASE = "https://wa.me/250781963981";

export function generateStaticParams() {
  return DEDICATED_PRODUCT_PAGES.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductPageBySlug(slug);
  if (!product) return {};

  return {
    title: product.seoTitle,
    description: product.seoDescription,
    alternates: {
      canonical: `/products/${product.slug}`,
    },
    openGraph: {
      title: `${product.seoTitle} | Pylarix`,
      description: product.seoDescription,
      url: `${SITE_URL}/products/${product.slug}`,
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductPageBySlug(slug);
  if (!product) notFound();

  const whatsappHref = `${WHATSAPP_BASE}?text=${encodeURIComponent(
    `Hello Pylarix, I would like a demo or more information about ${product.name}.`
  )}`;

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: product.name,
    applicationCategory: "BusinessApplication",
    description: product.seoDescription,
    creator: {
      "@type": "Organization",
      name: "Pylarix",
      url: SITE_URL,
    },
    url: `${SITE_URL}/products/${product.slug}`,
  };

  return (
    <article className="relative mx-auto max-w-5xl px-4 pb-24 pt-28 sm:px-6 lg:px-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      <Link
        href="/products"
        className="inline-flex min-h-[44px] items-center gap-2 text-[13.5px] font-medium text-silver transition-colors hover:text-crisp"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>All Products</span>
      </Link>

      <div className="glass-hub-panel mt-4 rounded-[28px] p-6 sm:p-10">
        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
          <div
            className={`relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-[22px] border shadow-xl ${
              product.tone === "crisp"
                ? "border-crisp/85 bg-crisp"
                : product.tone === "cobalt"
                  ? "border-crisp/30 bg-gradient-to-br from-[#527FF2] via-cobalt to-[#1A316E]"
                  : "border-crisp/25 bg-gradient-to-br from-[#273F7D] to-navy"
            }`}
          >
            {product.logoSrc ? (
              <img
                src={product.logoSrc}
                alt={`${product.name} logo`}
                className="h-full w-full object-contain p-2.5"
              />
            ) : (
              <Sparkles className="h-9 w-9 text-crisp" />
            )}
          </div>

          <div>
            <span className="inline-flex items-center rounded-full border border-crisp/25 bg-crisp/12 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-silver">
              {product.category}
            </span>
            <h1 className="mt-2 font-sans text-3xl font-semibold tracking-tight text-crisp sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-1.5 text-[15px] font-medium text-silver sm:text-[17px]">
              {product.tagline}
            </p>
          </div>
        </div>

        <p className="mt-6 max-w-[65ch] text-[15.5px] leading-[1.72] text-crisp/88 sm:text-[17px]">
          {product.overview}
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-crisp/15 bg-crisp/[0.05] p-5 sm:p-6">
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.18em] text-silver">
              Key Highlights
            </h2>
            <ul className="mt-4 space-y-3">
              {product.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[14px] text-crisp/90"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cobalt text-crisp">
                    <Check className="h-3 w-3 stroke-[2.5]" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-crisp/15 bg-crisp/[0.05] p-5 sm:p-6">
            <h2 className="text-[12px] font-semibold uppercase tracking-[0.18em] text-silver">
              Designed For
            </h2>
            <ul className="mt-4 space-y-3">
              {product.idealFor.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[14px] text-crisp/90"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-crisp" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-crisp px-6 py-3 text-[14px] font-semibold text-navy shadow-lg transition-all hover:bg-alabaster active:scale-[0.98]"
          >
            <span>Request Demo on WhatsApp</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <Link
            href="/contact"
            className="glass-pill inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 py-3 text-[14px] font-semibold text-crisp transition-all active:scale-[0.98]"
          >
            <span>Contact Pylarix</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

