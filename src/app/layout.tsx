import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AOSInit } from "@/components/providers/AOSInit";
import {
  GOOGLE_SITE_VERIFICATION,
  ORGANIZATION_JSONLD,
  SITE_NAME,
  SITE_URL,
} from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Pylarix — Software, Web, Mobile & AI Development in Rwanda",
    template: "%s | Pylarix",
  },
  description:
    "Pylarix is a technology company in Kigali, Rwanda building websites, custom software, mobile and desktop applications, AI solutions, and business automation for Rwandan and international organizations.",
  keywords: [
    "Website development company in Rwanda",
    "Custom software development Rwanda",
    "Mobile app development Rwanda",
    "Desktop application development Rwanda",
    "AI development company Rwanda",
    "Business automation Rwanda",
    "Cloud solutions Rwanda",
    "UI/UX design Rwanda",
    "Custom software development company",
    "AI software development services",
    "Pylarix",
    "ExBOS",
  ],
  alternates: {
    canonical: "/",
    languages: {
      en: "/",
    },
  },
  verification: {
    google: GOOGLE_SITE_VERIFICATION,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Pylarix — Beyond Technology. Solution Matters.",
    description:
      "We turn ideas into digital solutions that move businesses forward. Websites, custom software, mobile & desktop apps, and AI solutions from Kigali, Rwanda to global clients.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pylarix — Beyond Technology. Solution Matters.",
    description:
      "Websites, custom software, mobile & desktop applications, and AI-powered business solutions.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Iceland&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(ORGANIZATION_JSONLD),
          }}
        />
      </head>
      <body className="relative min-h-screen font-sans text-crisp antialiased selection:bg-crisp selection:text-navy">
        {/* Global Fixed SVG Wallpaper + Hard-Light Blue Ribbon Overlay */}
        <div className="wallpaper-container" aria-hidden="true" />

        <AOSInit />
        <Navbar />
        <main className="relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
