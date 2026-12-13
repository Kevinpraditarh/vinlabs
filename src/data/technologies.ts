import type { TechCategory } from "@/types/content";

/**
 * Editable technology ecosystem catalog.
 * Adjust items to strictly match the technologies actively supported by Vinlabs.
 */
export const TECHNOLOGY_ECOSYSTEM: TechCategory[] = [
  {
    id: "frontend",
    code: "TECH-01",
    name: { id: "Frontend", en: "Frontend" },
    note: {
      id: "Antarmuka web berkinerja tinggi dengan standar aksesibilitas modern.",
      en: "High-performance web interfaces built to modern accessibility standards.",
    },
    items: [
      { name: "Next.js", role: { id: "React Full-Stack Framework", en: "React Full-Stack Framework" }, badge: "NX" },
      { name: "React", role: { id: "Component UI Architecture", en: "Component UI Architecture" }, badge: "RC" },
      { name: "TypeScript", role: { id: "End-to-End Type Safety", en: "End-to-End Type Safety" }, badge: "TS" },
      { name: "Tailwind CSS", role: { id: "Design-Token Styling", en: "Design-Token Styling" }, badge: "TW" },
    ],
  },
  {
    id: "backend",
    code: "TECH-02",
    name: { id: "Backend", en: "Backend" },
    note: {
      id: "Layanan inti yang aman, modular, dan mudah dipelihara.",
      en: "Secure, modular, and maintainable server-side architectures.",
    },
    items: [
      { name: "Laravel / PHP", role: { id: "Enterprise Web & APIs", en: "Enterprise Web & APIs" }, badge: "LV" },
      { name: "Golang (Go)", role: { id: "High-Concurrency Services", en: "High-Concurrency Services" }, badge: "GO" },
      { name: "Python / Django", role: { id: "Backend & Data Services", en: "Backend & Data Services" }, badge: "PY" },
      { name: "CodeIgniter & Odoo", role: { id: "ERP & Modular Systems", en: "ERP & Modular Systems" }, badge: "OD" },
    ],
  },
  {
    id: "mobile",
    code: "TECH-03",
    name: { id: "Mobile Development", en: "Mobile Development" },
    note: {
      id: "Aplikasi iOS dan Android dengan pengalaman responsif dan sinkronisasi andal.",
      en: "Responsive iOS and Android apps with dependable synchronization.",
    },
    items: [
      { name: "Flutter / Dart", role: { id: "Cross-Platform iOS & Android", en: "Cross-Platform iOS & Android" }, badge: "FL" },
      { name: "React Native", role: { id: "JavaScript Mobile UI", en: "JavaScript Mobile UI" }, badge: "RN" },
      { name: "REST API Sync", role: { id: "Mobile-Backend Integration", en: "Mobile-Backend Integration" }, badge: "AP" },
    ],
  },
  {
    id: "database",
    code: "TECH-04",
    name: { id: "Database", en: "Database" },
    note: {
      id: "Penyimpanan data relasional, dokumen, dan caching berlatensi rendah.",
      en: "Relational integrity, flexible document storage, and low-latency caching.",
    },
    items: [
      { name: "MySQL", role: { id: "Relational Enterprise Store", en: "Relational Enterprise Store" }, badge: "MY" },
      { name: "PostgreSQL", role: { id: "Primary Relational Store", en: "Primary Relational Store" }, badge: "PG" },
      { name: "Prisma ORM", role: { id: "Typed Data Access", en: "Typed Data Access" }, badge: "PR" },
      { name: "Redis", role: { id: "In-Memory Cache & Queues", en: "In-Memory Cache & Queues" }, badge: "RD" },
    ],
  },
  {
    id: "cloud-devops",
    code: "TECH-05",
    name: { id: "Cloud & DevOps", en: "Cloud & DevOps" },
    note: {
      id: "Otomatisasi rilis, kontainerisasi, dan visibilitas infrastruktur.",
      en: "Automated delivery pipelines, containerization, and observability.",
    },
    items: [
      { name: "LAN / WAN / WLAN", role: { id: "Enterprise Network Design", en: "Enterprise Network Design" }, badge: "NW" },
      { name: "Firewall, VLAN & VPN", role: { id: "Secure Remote Access", en: "Secure Remote Access" }, badge: "FW" },
      { name: "Docker & Cloud", role: { id: "Containerized Deployment", en: "Containerized Deployment" }, badge: "DK" },
      { name: "GitHub Actions", role: { id: "Automated CI/CD", en: "Automated CI/CD" }, badge: "CI" },
    ],
  },
  {
    id: "ai-automation",
    code: "TECH-06",
    name: { id: "AI & Automation", en: "AI & Automation" },
    note: {
      id: "Integrasi kecerdasan buatan yang terukur dan orkestrasi alur kerja.",
      en: "Governed AI workflows, structured retrieval, and process orchestration.",
    },
    items: [
      { name: "LLM Integration", role: { id: "Structured Prompt & Tooling", en: "Structured Prompt & Tooling" }, badge: "AI" },
      { name: "Vector Search", role: { id: "Semantic Knowledge Retrieval", en: "Semantic Knowledge Retrieval" }, badge: "VS" },
      { name: "Workflow Engines", role: { id: "Process Orchestration", en: "Process Orchestration" }, badge: "WF" },
      { name: "OCR / Extraction", role: { id: "Document Digitization", en: "Document Digitization" }, badge: "OC" },
    ],
  },
  {
    id: "integration-api",
    code: "TECH-07",
    name: { id: "Integration & API", en: "Integration & API" },
    note: {
      id: "Interoperabilitas sistem yang tangguh dengan kontrak data jelas.",
      en: "Resilient interoperability with strict contracts and event reliability.",
    },
    items: [
      { name: "REST / OpenAPI", role: { id: "Standardized API Specs", en: "Standardized API Specs" }, badge: "AP" },
      { name: "GraphQL", role: { id: "Typed Data Federation", en: "Typed Data Federation" }, badge: "GQ" },
      { name: "Webhooks & Queues", role: { id: "Async Event Reliability", en: "Async Event Reliability" }, badge: "MQ" },
      { name: "OAuth 2.0 / OIDC", role: { id: "Enterprise Identity & SSO", en: "Enterprise Identity & SSO" }, badge: "ID" },
    ],
  },
  {
    id: "design-engineering",
    code: "TECH-08",
    name: { id: "Design & Product Engineering", en: "Design & Product Engineering" },
    note: {
      id: "Penyelarasan desain visual, prototipe, dan token komponen produksi.",
      en: "Aligning interface design, prototyping, and production component tokens.",
    },
    items: [
      { name: "Figma", role: { id: "UI Systems & Prototyping", en: "UI Systems & Prototyping" }, badge: "FG" },
      { name: "Design Tokens", role: { id: "Cross-Platform Consistency", en: "Cross-Platform Consistency" }, badge: "DT" },
      { name: "Storybook", role: { id: "Component Documentation", en: "Component Documentation" }, badge: "SB" },
      { name: "WCAG 2.2 AA", role: { id: "Accessibility Verification", en: "Accessibility Verification" }, badge: "A11Y" },
    ],
  },
];
