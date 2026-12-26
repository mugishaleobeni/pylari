import type { Metadata } from "next";
import { AboutSection } from "@/components/sections/AboutSection";

export const metadata: Metadata = {
  title: "About Pylarix — Mugisha Leobeni & Nishimwe Samuel Kleber",
  description:
    "Meet the co-founders of Pylarix, Mugisha Leobeni and Nishimwe Samuel Kleber — building meaningful software, AI, and digital solutions in Kigali, Rwanda and worldwide.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return <AboutSection />;
}
