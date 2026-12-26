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
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  capabilities: string[];
  iconKey: ServiceIconKey;
  seoTitle: string;
  seoDescription: string;
  rwandaFocus: string;
  globalFocus: string;
  processSteps: Array<{ step: string; detail: string }>;
}

export const PYLARIX_SERVICES: PylarixService[] = [
  {
    number: "01",
    id: "website-development",
    slug: "website-development",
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
    seoTitle: "Website Development Company in Rwanda & Worldwide",
    seoDescription:
      "Professional corporate, business, e-commerce, and custom web application development from Kigali, Rwanda for local and international organizations.",
    rwandaFocus:
      "We help businesses in Kigali and across Rwanda replace slow templates with fast, mobile-first websites engineered for local search visibility, WhatsApp inquiries, and online sales.",
    globalFocus:
      "For startups and international organizations, we engineer modern Next.js and React web platforms remotely with clean architecture, strong Core Web Vitals, and maintainable codebases.",
    processSteps: [
      {
        step: "Discovery & Structure",
        detail:
          "Define your audience, conversion goals, sitemap, and SEO keyword architecture.",
      },
      {
        step: "Responsive UI/UX",
        detail:
          "Design clean, mobile-first layouts calibrated for phones, tablets, and desktops.",
      },
      {
        step: "Engineering & Performance",
        detail:
          "Build fast, accessible pages with semantic HTML, structured data, and crisp animations.",
      },
      {
        step: "Launch & Continuity",
        detail:
          "Deploy on global edge hosting with analytics, indexing, and ongoing technical support.",
      },
    ],
  },
  {
    number: "02",
    id: "custom-software-development",
    slug: "custom-software-development",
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
    seoTitle: "Custom Software Development Rwanda | ERP, CRM & Business Systems",
    seoDescription:
      "Bespoke business management systems, ERP, CRM, inventory, and financial software engineered in Kigali, Rwanda for local enterprises and international teams.",
    rwandaFocus:
      "Many growing Rwandan companies outgrow spreadsheets and fragmented tools. We build tailored management, inventory, and financial systems aligned with local workflows and reporting needs.",
    globalFocus:
      "We partner remotely with international businesses to design and deliver reliable SaaS platforms, internal tools, and custom operational software with transparent milestones.",
    processSteps: [
      {
        step: "Operations Mapping",
        detail:
          "Audit your existing workflows, bottlenecks, roles, and data structures.",
      },
      {
        step: "System Architecture",
        detail:
          "Design a secure database schema, API layer, and modular application blueprint.",
      },
      {
        step: "Iterative Delivery",
        detail:
          "Ship working milestones early so your team can test real business flows.",
      },
      {
        step: "Training & Support",
        detail:
          "Deploy, onboard your staff, and provide long-term maintenance and upgrades.",
      },
    ],
  },
  {
    number: "03",
    id: "mobile-app-development",
    slug: "mobile-app-development",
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
    seoTitle: "Mobile App Development Rwanda | Android, iOS & Cross-Platform",
    seoDescription:
      "Reliable Android, iOS, and cross-platform mobile applications developed in Rwanda for customer-facing services, field operations, and global startups.",
    rwandaFocus:
      "With mobile-first adoption across Rwanda, we engineer lightweight, fast Android and iOS apps that perform smoothly on everyday devices and varying network conditions.",
    globalFocus:
      "We help international product teams ship cross-platform and native mobile apps backed by clean APIs, secure authentication, and store-ready release pipelines.",
    processSteps: [
      {
        step: "User Flow & Prototyping",
        detail:
          "Map core mobile journeys for speed, thumb-friendly navigation, and offline resilience.",
      },
      {
        step: "App & API Engineering",
        detail:
          "Build Android, iOS, or cross-platform codebases connected to your cloud backend.",
      },
      {
        step: "Device QA & Testing",
        detail:
          "Verify stability, battery efficiency, and responsive layouts across real screen sizes.",
      },
      {
        step: "Store Publishing",
        detail:
          "Prepare Play Store and App Store releases with crash monitoring and update support.",
      },
    ],
  },
  {
    number: "04",
    id: "desktop-application-development",
    slug: "desktop-app-development",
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
    seoTitle: "Desktop Application Development Rwanda | Windows, macOS & Offline Apps",
    seoDescription:
      "Fast, offline-capable Windows, macOS, and cross-platform desktop software engineered by Pylarix in Kigali, Rwanda for businesses and international clients.",
    rwandaFocus:
      "Businesses across Rwanda—from retail and pharmacies to logistics and offices—often require dependable offline-capable desktop software that keeps running even when internet connectivity fluctuates.",
    globalFocus:
      "We build cross-platform desktop utilities, enterprise workstations, and native-feeling productivity apps (like our own Zee Downloader) for clients worldwide.",
    processSteps: [
      {
        step: "Requirements & Platform Choice",
        detail:
          "Select the ideal Windows, macOS, or cross-platform stack for your workload.",
      },
      {
        step: "Offline-First Architecture",
        detail:
          "Engineer local storage, background sync, and hardware/OS integrations cleanly.",
      },
      {
        step: "Interface & Speed Polish",
        detail:
          "Craft intuitive desktop menus, keyboard shortcuts, and fast startup times.",
      },
      {
        step: "Packaging & Updates",
        detail:
          "Deliver clean installers and smooth update channels for your users.",
      },
    ],
  },
  {
    number: "05",
    id: "ai-intelligent-solutions",
    slug: "ai-solutions",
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
    seoTitle: "AI Development Company Rwanda | AI Software & Automation Services",
    seoDescription:
      "Practical AI applications, business assistants, machine learning solutions, and intelligent automation built by Pylarix in Rwanda for local and global organizations.",
    rwandaFocus:
      "We focus on practical AI—helping Rwandan companies automate customer inquiries, analyze operational records, and extract clear business insights without unnecessary hype.",
    globalFocus:
      "For international startups and enterprises, we integrate LLMs, AI agents, retrieval pipelines, and custom ML workflows into production software safely and reliably.",
    processSteps: [
      {
        step: "Use-Case Feasibility",
        detail:
          "Identify high-ROI tasks where AI saves measurable time or improves accuracy.",
      },
      {
        step: "Data & Model Pipeline",
        detail:
          "Connect your documents, databases, or APIs with structured prompts and guardrails.",
      },
      {
        step: "Application Integration",
        detail:
          "Embed AI assistants and analytics cleanly into your web, mobile, or WhatsApp flows.",
      },
      {
        step: "Evaluation & Monitoring",
        detail:
          "Measure response quality, latency, and cost so your AI stays dependable.",
      },
    ],
  },
  {
    number: "06",
    id: "automation-integrations",
    slug: "automation-integrations",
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
    seoTitle: "Business Automation Rwanda | API, WhatsApp & System Integrations",
    seoDescription:
      "Business process automation, custom API development, WhatsApp Business and email integrations by Pylarix in Kigali, Rwanda and remotely worldwide.",
    rwandaFocus:
      "We help Rwandan teams eliminate manual data entry by connecting WhatsApp Business, email alerts, billing systems, and internal management dashboards automatically.",
    globalFocus:
      "We architect reliable webhook pipelines, custom REST APIs, and cross-platform automations for international teams running multi-tool SaaS stacks.",
    processSteps: [
      {
        step: "Workflow Audit",
        detail:
          "Spot repetitive manual tasks and disconnected systems slowing down your staff.",
      },
      {
        step: "API & Connector Design",
        detail:
          "Build fault-tolerant integrations with retries, logging, and clean data mapping.",
      },
      {
        step: "Messaging & Payment Hooks",
        detail:
          "Automate WhatsApp notifications, email summaries, and payment confirmations.",
      },
      {
        step: "Reliability Verification",
        detail:
          "Monitor automated jobs with alerts so nothing silently fails in production.",
      },
    ],
  },
  {
    number: "07",
    id: "cloud-infrastructure",
    slug: "cloud-infrastructure",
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
    seoTitle: "Cloud Solutions Rwanda | Deployment, Databases & Infrastructure",
    seoDescription:
      "Managed cloud deployment, database management, server configuration, and performance optimization by Pylarix for businesses in Rwanda and worldwide.",
    rwandaFocus:
      "We help local organizations deploy web apps and internal systems with fast edge delivery, automated database backups, SSL security, and dependable uptime.",
    globalFocus:
      "We configure scalable cloud environments, CI/CD pipelines, and observability setups for international applications serving distributed users.",
    processSteps: [
      {
        step: "Infrastructure Assessment",
        detail:
          "Evaluate traffic patterns, security requirements, and hosting cost efficiency.",
      },
      {
        step: "Environment Provisioning",
        detail:
          "Configure cloud servers, edge networks, managed databases, and automated backups.",
      },
      {
        step: "CI/CD & Security Hardening",
        detail:
          "Set up repeatable deployments, HTTPS, environment isolation, and access controls.",
      },
      {
        step: "Monitoring & Tuning",
        detail:
          "Track uptime, latency, and database query speed for sustained performance.",
      },
    ],
  },
  {
    number: "08",
    id: "uiux-product-design",
    slug: "ui-ux-design",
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
    seoTitle: "UI/UX Design Rwanda | Product Design, Prototyping & Design Systems",
    seoDescription:
      "Human-centered UI/UX design, wireframing, interactive prototyping, and scalable design systems crafted by Pylarix in Kigali, Rwanda for local and global products.",
    rwandaFocus:
      "Clear, intuitive interfaces dramatically reduce staff training time and boost customer trust for Rwandan digital products across mobile and desktop.",
    globalFocus:
      "We collaborate remotely with product teams worldwide to turn complex workflows into cohesive interfaces, interactive prototypes, and tokenized design systems.",
    processSteps: [
      {
        step: "UX Research & Flows",
        detail:
          "Understand your users' goals and simplify complex steps into clear journeys.",
      },
      {
        step: "Wireframes & Prototypes",
        detail:
          "Validate layout structure and interactions before writing production code.",
      },
      {
        step: "Visual Design & Systems",
        detail:
          "Establish typography, color tokens, and reusable UI components.",
      },
      {
        step: "Engineering Handoff",
        detail:
          "Ensure pixel-accurate, responsive, accessible implementation across devices.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): PylarixService | undefined {
  return PYLARIX_SERVICES.find((s) => s.slug === slug);
}
