export interface DedicatedProductPage {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  logoSrc?: string;
  tone: "navy" | "crisp" | "cobalt";
  seoTitle: string;
  seoDescription: string;
  overview: string;
  highlights: string[];
  idealFor: string[];
}

export const DEDICATED_PRODUCT_PAGES: DedicatedProductPage[] = [
  {
    slug: "exbos",
    name: "ExBOS",
    tagline: "Unified Business Operations Management System",
    category: "Proprietary Product by Pylarix",
    logoSrc: "/products/exbos-logo.png",
    tone: "navy",
    seoTitle: "ExBOS — Business Operations Management Software by Pylarix",
    seoDescription:
      "ExBOS by Pylarix unifies business operations, inventory, finance, and team workflows in one dependable management platform built in Rwanda for growing businesses.",
    overview:
      "ExBOS is Pylarix's flagship proprietary business operations platform. Designed to eliminate scattered spreadsheets and manual tracking, ExBOS brings daily operations, inventory control, financial records, and staff accountability into one clean interface.",
    highlights: [
      "Unified executive and operational dashboard",
      "Real-time inventory and financial control modules",
      "Role-based access permissions and clear audit trails",
      "Built for fast adoption by growing teams in Rwanda and internationally",
    ],
    idealFor: [
      "Growing SMEs & multi-branch businesses",
      "Retail, wholesale, and distribution companies",
      "Service organizations seeking operational clarity",
    ],
  },
  {
    slug: "ai-client-finder",
    name: "Pylarix AI Client Finder",
    tagline: "Intelligent Business Discovery & Client Prospecting",
    category: "Proprietary Product by Pylarix",
    tone: "cobalt",
    seoTitle: "Pylarix AI Client Finder — Intelligent Client Prospecting Platform",
    seoDescription:
      "Discover, qualify, and prioritize high-fit business prospects faster with Pylarix AI Client Finder — intelligent prospecting software built by Pylarix.",
    overview:
      "Pylarix AI Client Finder helps agencies, B2B teams, and growing companies discover relevant businesses, evaluate digital readiness, and organize outreach-ready prospect pipelines without hours of manual searching.",
    highlights: [
      "Automated business discovery across target sectors and regions",
      "AI-assisted qualification and priority scoring",
      "Structured, outreach-ready prospect profiles",
      "Designed for lean sales teams targeting local and global markets",
    ],
    idealFor: [
      "B2B service providers and digital agencies",
      "Sales teams expanding into new regions",
      "Founders seeking consistent, qualified lead pipelines",
    ],
  },
  {
    slug: "zee-downloader",
    name: "Zee Downloader",
    tagline: "Fast, Reliable Cross-Platform Desktop Downloader",
    category: "Proprietary Desktop Application by Pylarix",
    logoSrc: "/products/zee-downloader-logo.png",
    tone: "crisp",
    seoTitle: "Zee Downloader — Desktop Media & File Downloader by Pylarix",
    seoDescription:
      "Zee Downloader is a fast, clean desktop application developed by Pylarix for effortless high-speed media and batch file downloads with offline control.",
    overview:
      "Zee Downloader is a lightweight desktop application engineered by Pylarix to make downloading media and files fast, reliable, and distraction-free—with clear quality selection, batch queues, and offline-ready local management.",
    highlights: [
      "Clean, native-feeling desktop interface with zero clutter",
      "High-speed downloads with batch queue management",
      "Flexible format and resolution controls",
      "Dependable offline access to saved files",
    ],
    idealFor: [
      "Creators, researchers, and everyday desktop users",
      "Teams needing reliable offline media archiving",
      "Users who prefer fast native desktop tools over ad-heavy sites",
    ],
  },
];

export function getProductPageBySlug(
  slug: string
): DedicatedProductPage | undefined {
  return DEDICATED_PRODUCT_PAGES.find((p) => p.slug === slug);
}
