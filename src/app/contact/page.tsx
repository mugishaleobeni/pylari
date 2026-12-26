import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/ContactSection";

export const metadata: Metadata = {
  title: "Contact Pylarix — Kigali, Rwanda & Remote Global Inquiries",
  description:
    "Contact Pylarix on WhatsApp or phone (+250 781 963 981 / 0787 101 254) to discuss website development, custom software, mobile/desktop apps, or AI solutions.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return <ContactSection />;
}
