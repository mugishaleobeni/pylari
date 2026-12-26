import type { Metadata } from "next";
import { ServicesSection } from "@/components/sections/ServicesSection";

export const metadata: Metadata = {
  title: "Services — Web, Software, Mobile, Desktop & AI Development in Rwanda",
  description:
    "Explore Pylarix's 8 core engineering services: Website Development, Custom Software, Mobile & Desktop Apps, AI Solutions, Business Automation, Cloud Infrastructure, and UI/UX Design.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  return <ServicesSection />;
}
