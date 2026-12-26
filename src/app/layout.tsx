import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AOSInit } from "@/components/providers/AOSInit";

export const metadata: Metadata = {
  title: "Pylarix — Beyond Technology. Solution Matters.",
  description:
    "We turn ideas into digital solutions that move businesses forward. Pylarix builds websites, mobile applications, custom software, and AI-powered solutions.",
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
