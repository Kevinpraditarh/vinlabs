import type { UniverseNode } from "@/types/content";

/**
 * Interactive topology for the Vinlabs Digital Universe.
 * Each node connects to sibling domains to illustrate how Vinlabs
 * engineers integrated technology ecosystems rather than isolated silos.
 */
export const UNIVERSE_NODES: UniverseNode[] = [
  {
    id: "software-engineering",
    code: "NODE-01",
    x: 500,
    y: 120,
    label: { id: "Software Engineering", en: "Software Engineering" },
    shortLabel: { id: "Software Eng.", en: "Software Eng." },
    description: {
      id: "Inti rekayasa Vinlabs—membangun aplikasi web, layanan backend, dan sistem khusus dengan arsitektur bersih, teruji, dan siap berkembang.",
      en: "The engineering core of Vinlabs—building custom applications, backend services, and web platforms on clean, tested, scalable foundations.",
    },
    relatedCapabilities: [
      { id: "Custom Software Development", en: "Custom Software Development" },
      { id: "Web Application Development", en: "Web Application Development" },
      { id: "API & Microservices Design", en: "API & Modular Backend Design" },
    ],
    connectedTo: [
      "enterprise-solutions",
      "product-design",
      "cloud-infrastructure",
      "data-integration",
    ],
    serviceAnchorId: "custom-software",
    ctaLabel: {
      id: "Lihat Kapabilitas Rekayasa",
      en: "Explore Software Capabilities",
    },
  },
  {
    id: "enterprise-solutions",
    code: "NODE-02",
    x: 820,
    y: 230,
    label: { id: "Enterprise Solutions", en: "Enterprise Solutions" },
    shortLabel: { id: "Enterprise", en: "Enterprise" },
    description: {
      id: "Sistem skala organisasi yang menyatukan alur operasional, otorisasi peran, pelaporan manajemen, dan kepatuhan proses internal.",
      en: "Organization-scale platforms unifying operational workflows, role governance, management reporting, and cross-department coordination.",
    },
    relatedCapabilities: [
      { id: "Enterprise Systems & Integration", en: "Enterprise Systems & Integration" },
      { id: "IT Consulting & Digital Transformation", en: "IT Consulting & Digital Transformation" },
      { id: "Role-Based Governance & Audit Trails", en: "Role-Based Governance & Audit Trails" },
    ],
    connectedTo: [
      "software-engineering",
      "data-integration",
      "artificial-intelligence",
      "cloud-infrastructure",
    ],
    serviceAnchorId: "enterprise-integration",
    ctaLabel: {
      id: "Pelajari Solusi Enterprise",
      en: "Explore Enterprise Solutions",
    },
  },
  {
    id: "artificial-intelligence",
    code: "NODE-03",
    x: 760,
    y: 470,
    label: { id: "Artificial Intelligence", en: "Artificial Intelligence" },
    shortLabel: { id: "AI & Automation", en: "AI & Automation" },
    description: {
      id: "Otomatisasi proses bisnis dan penerapan AI secara terukur—membantu tim mengolah informasi lebih cepat dengan kontrol dan akurasi terjaga.",
      en: "Pragmatic AI integration and workflow automation—helping teams process unstructured information faster with verifiable guardrails.",
    },
    relatedCapabilities: [
      { id: "AI & Business Process Automation", en: "AI & Business Process Automation" },
      { id: "Intelligent Document Extraction", en: "Intelligent Document Extraction" },
      { id: "Internal Knowledge Retrieval (RAG)", en: "Internal Knowledge Retrieval (RAG)" },
    ],
    connectedTo: [
      "enterprise-solutions",
      "data-integration",
      "cloud-infrastructure",
    ],
    serviceAnchorId: "ai-automation",
    ctaLabel: {
      id: "Jelajahi AI & Otomatisasi",
      en: "Explore AI & Automation",
    },
  },
  {
    id: "data-integration",
    code: "NODE-04",
    x: 500,
    y: 340,
    label: { id: "Data & Integration", en: "Data & Integration" },
    shortLabel: { id: "Data & API", en: "Data & API" },
    description: {
      id: "Jaringan penghubung antar-sistem yang memastikan aliran data bersih, tersinkronisasi real-time, dan siap menjadi landasan keputusan bisnis.",
      en: "The connective fabric linking disparate applications so data flows cleanly, stays synchronized, and powers trustworthy reporting.",
    },
    relatedCapabilities: [
      { id: "API Orchestration & Webhooks", en: "API Orchestration & Webhooks" },
      { id: "ERP / CRM & Payment Sync", en: "ERP / CRM & Payment Sync" },
      { id: "Structured Data Pipelines", en: "Structured Data Pipelines" },
    ],
    connectedTo: [
      "software-engineering",
      "enterprise-solutions",
      "artificial-intelligence",
      "cloud-infrastructure",
      "product-design",
    ],
    serviceAnchorId: "enterprise-integration",
    ctaLabel: {
      id: "Lihat Arsitektur Integrasi",
      en: "Explore Integration Capabilities",
    },
  },
  {
    id: "cloud-infrastructure",
    code: "NODE-05",
    x: 240,
    y: 470,
    label: { id: "Cloud Infrastructure", en: "Cloud Infrastructure" },
    shortLabel: { id: "Cloud & DevOps", en: "Cloud & DevOps" },
    description: {
      id: "Lingkungan deployment modern yang terotomatisasi dengan pemantauan penuh, skalabilitas elastis, dan praktik keamanan infrastruktur.",
      en: "Automated cloud deployment environments backed by observability, resilient scaling, and disciplined infrastructure hardening.",
    },
    relatedCapabilities: [
      { id: "Cloud Solutions & Infrastructure", en: "Cloud Solutions & Infrastructure" },
      { id: "CI/CD & Infrastructure as Code", en: "CI/CD & Infrastructure as Code" },
      { id: "Observability & Incident Readiness", en: "Observability & Incident Readiness" },
    ],
    connectedTo: [
      "software-engineering",
      "enterprise-solutions",
      "data-integration",
      "artificial-intelligence",
    ],
    serviceAnchorId: "cloud-infrastructure",
    ctaLabel: {
      id: "Tinjau Fondasi Cloud",
      en: "Explore Cloud Capabilities",
    },
  },
  {
    id: "product-design",
    code: "NODE-06",
    x: 180,
    y: 230,
    label: { id: "Digital Product Design", en: "Digital Product Design" },
    shortLabel: { id: "Product Design", en: "Product Design" },
    description: {
      id: "Menjembatani kekuatan rekayasa dengan kejelasan manusia melalui riset alur kerja, antarmuka presisi, dan design system lintas platform.",
      en: "Bridging deep engineering with human clarity through workflow research, precision interfaces, and cross-platform design systems.",
    },
    relatedCapabilities: [
      { id: "UI/UX & Digital Product Design", en: "UI/UX & Digital Product Design" },
      { id: "Mobile Application Experience", en: "Mobile Application Experience" },
      { id: "Accessible Design Systems", en: "Accessible Design Systems" },
    ],
    connectedTo: ["software-engineering", "data-integration"],
    serviceAnchorId: "product-design",
    ctaLabel: {
      id: "Lihat Kapabilitas Desain",
      en: "Explore Product Design",
    },
  },
];
