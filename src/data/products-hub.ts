export type ProductHubIconKey =
  | "exbos"
  | "ai-finder"
  | "web-3d"
  | "zee-downloader"
  | "erp"
  | "mobile"
  | "ai-agents";

export type ProductTileTone = "cobalt" | "navy" | "crisp" | "glass-blue";

export interface ProductHubItem {
  id: string;
  name: string;
  subtitle: string;
  category: "Proprietary Product" | "Client Solution";
  iconKey: ProductHubIconKey;
  logoSrc?: string;
  tone: ProductTileTone;
  summary: string;
  deliverables: string[];
}

export const PRODUCT_HUB_ITEMS: ProductHubItem[] = [
  {
    id: "exbos",
    name: "ExBOS",
    subtitle: "Operations OS",
    category: "Proprietary Product",
    iconKey: "exbos",
    logoSrc: "/products/exbos-logo.png",
    tone: "navy",
    summary:
      "Pylarix's flagship business operations management platform unifying workflows, inventory, finance, and real-time operational visibility in one cohesive system.",
    deliverables: [
      "Unified Business Operations Dashboard",
      "Inventory & Financial Control Modules",
      "Role-Based Permissions & Audit Trails",
    ],
  },
  {
    id: "hingasmart",
    name: "HingaSmart",
    subtitle: "Smart AgriTech",
    category: "Client Solution",
    iconKey: "ai-finder",
    logoSrc: "/products/hingasmart-logo.png",
    tone: "crisp",
    summary:
      "Digital smart-agriculture platform built to help farmers, cooperatives, and agribusinesses modernize cultivation, monitor yields, and streamline operations.",
    deliverables: [
      "Smart Farm & Crop Management",
      "Real-Time Agricultural Insights",
      "Farmer & Cooperative Digital Tools",
    ],
  },
  {
    id: "smart-move-transport",
    name: "Smart Move Transport",
    subtitle: "Transport & Mobility",
    category: "Client Solution",
    iconKey: "web-3d",
    logoSrc: "/products/smartmove-logo.png",
    tone: "crisp",
    summary:
      "Modern transport and mobility platform engineered for Smart Move Transport Limited to streamline bookings, fleet coordination, and reliable passenger & logistics operations.",
    deliverables: [
      "Online Booking & Dispatch System",
      "Fleet & Route Operations Management",
      "Seamless Customer Mobility Experience",
    ],
  },
  {
    id: "zee-downloader",
    name: "Zee Downloader",
    subtitle: "Desktop Downloader",
    category: "Proprietary Product",
    iconKey: "zee-downloader",
    logoSrc: "/products/zee-downloader-logo.png",
    tone: "crisp",
    summary:
      "Fast, reliable desktop downloader application built by Pylarix for effortless high-speed media and file downloads with a clean native desktop interface.",
    deliverables: [
      "Cross-Platform Desktop Application",
      "High-Speed Media & Batch Queue Downloads",
      "Format, Resolution & Offline File Control",
    ],
  },
  {
    id: "enterprise-erp",
    name: "Enterprise ERP",
    subtitle: "Finance & CRM",
    category: "Client Solution",
    iconKey: "erp",
    tone: "glass-blue",
    summary:
      "Tailored enterprise applications, ERP & CRM suites, inventory management, financial software, and multi-tenant SaaS platforms built around your exact operations.",
    deliverables: [
      "Custom ERP & CRM Platforms",
      "Financial & Inventory Management",
      "Scalable Multi-Tenant SaaS Systems",
    ],
  },
  {
    id: "mobile-suite",
    name: "Mobile Suite",
    subtitle: "iOS & Android",
    category: "Client Solution",
    iconKey: "mobile",
    tone: "navy",
    summary:
      "Native Android, iOS, and cross-platform business mobile applications delivering responsive performance, offline resilience, and seamless backend sync.",
    deliverables: [
      "Native Android & iOS Applications",
      "Cross-Platform Business Apps",
      "App Store Deployment & Telemetry",
    ],
  },
  {
    id: "ai-agents",
    name: "AI Agents",
    subtitle: "ML & Assistants",
    category: "Client Solution",
    iconKey: "ai-agents",
    tone: "cobalt",
    summary:
      "AI-powered applications, autonomous assistants, custom machine learning models, and intelligent workflow automation embedded directly into your tools.",
    deliverables: [
      "Autonomous AI Agents & Assistants",
      "Custom ML Model Development",
      "Enterprise AI Integration",
    ],
  },
];
