export type ServiceIconKey =
  | "web"
  | "software"
  | "mobile"
  | "desktop"
  | "ai"
  | "automation"
  | "cloud"
  | "design";

export interface PylarixService {
  number: string;
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  capabilities: string[];
  iconKey: ServiceIconKey;
}

export const PYLARIX_SERVICES: PylarixService[] = [
  {
    number: "01",
    id: "website-development",
    title: "Website Development",
    shortTitle: "Website Development",
    description:
      "Professional, responsive websites that help businesses establish their online presence, attract customers, and grow.",
    capabilities: [
      "Business websites",
      "E-commerce websites",
      "Corporate websites",
      "Web applications",
    ],
    iconKey: "web",
  },
  {
    number: "02",
    id: "custom-software-development",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    description:
      "Software designed around your business operations, workflows, and specific requirements.",
    capabilities: [
      "Business management systems",
      "ERP and CRM solutions",
      "Inventory and financial systems",
      "Custom business applications",
    ],
    iconKey: "software",
  },
  {
    number: "03",
    id: "mobile-app-development",
    title: "Mobile App Development",
    shortTitle: "Mobile App Dev",
    description:
      "Mobile applications that make services and business operations accessible from anywhere.",
    capabilities: [
      "Android applications",
      "iOS applications",
      "Cross-platform applications",
      "Business mobile applications",
    ],
    iconKey: "mobile",
  },
  {
    number: "04",
    id: "desktop-application-development",
    title: "Desktop Application Development",
    shortTitle: "Desktop Applications",
    description:
      "Powerful desktop software designed to help businesses and individuals perform tasks efficiently, with reliable functionality and intuitive interfaces.",
    capabilities: [
      "Windows desktop applications",
      "macOS desktop applications",
      "Cross-platform desktop software",
      "Business and management applications",
      "Offline-capable applications",
      "Desktop system integrations",
    ],
    iconKey: "desktop",
  },
  {
    number: "05",
    id: "ai-intelligent-solutions",
    title: "AI & Intelligent Solutions",
    shortTitle: "AI & Intelligent Solutions",
    description:
      "Practical AI solutions that help businesses automate tasks, understand information, and make better decisions.",
    capabilities: [
      "AI-powered applications",
      "AI assistants and chatbots",
      "Machine learning solutions",
      "Data analysis and intelligent automation",
    ],
    iconKey: "ai",
  },
  {
    number: "06",
    id: "automation-integrations",
    title: "Automation & Integrations",
    shortTitle: "Automation & Integrations",
    description:
      "Connect business tools and automate repetitive processes to save time and improve efficiency.",
    capabilities: [
      "Business process automation",
      "API development and integration",
      "WhatsApp and email integrations",
      "Third-party system integrations",
    ],
    iconKey: "automation",
  },
  {
    number: "07",
    id: "cloud-infrastructure",
    title: "Cloud & Infrastructure",
    shortTitle: "Cloud & Infrastructure",
    description:
      "Reliable infrastructure to deploy, operate, and maintain digital products.",
    capabilities: [
      "Cloud deployment",
      "Database management",
      "Server configuration",
      "Performance and infrastructure optimization",
    ],
    iconKey: "cloud",
  },
  {
    number: "08",
    id: "uiux-product-design",
    title: "UI/UX & Product Design",
    shortTitle: "UI/UX & Product Design",
    description:
      "User-friendly digital experiences designed to make software easier to understand and use.",
    capabilities: [
      "UI design",
      "UX research and planning",
      "Prototyping and wireframing",
      "Design systems",
    ],
    iconKey: "design",
  },
];

