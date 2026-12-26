import type { Metadata } from "next";
import { ProductsHubSection } from "@/components/sections/ProductsHubSection";

export const metadata: Metadata = {
  title: "Products & Solutions — ExBOS, HingaSmart, Smart Move & Zee Downloader",
  description:
    "Discover Pylarix's proprietary products including ExBOS and Zee Downloader alongside bespoke client solutions engineered in Rwanda.",
  alternates: {
    canonical: "/products",
  },
};

export default function ProductsPage() {
  return <ProductsHubSection />;
}
