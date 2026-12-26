import React from "react";
import Link from "next/link";
import { PylarixMark } from "@/components/brand/PylarixMark";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-crisp/15 bg-navy/45 backdrop-blur-xl">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          {/* Brand */}
          <div>
            <Link href="/#home" className="inline-flex items-center gap-2.5">
              <PylarixMark variant="crisp" className="h-6 w-6" />
              <span className="font-brand text-[23px] leading-none tracking-[0.14em] text-crisp">
                PYLARIX
              </span>
            </Link>
            <p className="mt-2.5 text-[13.5px] text-crisp/75">
              Beyond Technology. Solution Matters.
            </p>
          </div>

          {/* Navigation */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-6 text-[13.5px] font-medium text-crisp/75"
          >
            <Link href="/#home" className="transition-colors hover:text-crisp">
              Home
            </Link>
            <Link
              href="/#services"
              className="transition-colors hover:text-crisp"
            >
              Services
            </Link>
            <Link
              href="/#products"
              className="transition-colors hover:text-crisp"
            >
              Products
            </Link>
            <Link href="/#about" className="transition-colors hover:text-crisp">
              About
            </Link>
            <Link
              href="/insights"
              className="transition-colors hover:text-crisp"
            >
              Insights
            </Link>
            <Link
              href="/contact"
              className="transition-colors hover:text-crisp"
            >
              Contact
            </Link>
          </nav>

          {/* Direct Phone & WhatsApp */}
          <div className="flex flex-col gap-1 text-[13.5px] text-crisp/80 md:text-right">
            <a
              href="https://wa.me/250781963981"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-crisp transition-opacity hover:opacity-80"
            >
              +250 781 963 981 (WhatsApp &amp; Call)
            </a>
            <a
              href="tel:+250787101254"
              className="text-crisp/75 transition-colors hover:text-crisp"
            >
              0787 101 254 (Call)
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-crisp/12 pt-6 text-[12.5px] text-silver/80 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Pylarix. All rights reserved.</p>
          <p>Founded by Mugisha Leobeni &amp; Nishimwe Samuel Kleber.</p>
        </div>
      </div>
    </footer>
  );
}

