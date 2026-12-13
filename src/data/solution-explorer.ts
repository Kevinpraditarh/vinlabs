import type { ExplorerOption, SolutionRecommendation } from "@/types/content";

export const EXPLORER_INDUSTRIES: ExplorerOption[] = [
  { id: "healthcare", label: { id: "Kesehatan", en: "Healthcare" } },
  { id: "financial", label: { id: "Keuangan & Perbankan", en: "Financial Services" } },
  { id: "retail", label: { id: "Ritel & E-Commerce", en: "Retail & E-Commerce" } },
  { id: "manufacturing", label: { id: "Manufaktur", en: "Manufacturing" } },
  { id: "logistics", label: { id: "Logistik & Distribusi", en: "Logistics & Supply Chain" } },
  { id: "education", label: { id: "Pendidikan", en: "Education" } },
  { id: "government", label: { id: "Pemerintahan & Publik", en: "Government & Public" } },
  { id: "professional", label: { id: "Jasa Profesional / Lainnya", en: "Professional Services / Other" } },
];

export const EXPLORER_CHALLENGES: ExplorerOption[] = [
  {
    id: "manual-processes",
    label: { id: "Proses Operasional Masih Manual", en: "Manual Operational Bottlenecks" },
    description: {
      id: "Ketergantungan tinggi pada spreadsheet, persetujuan manual, atau input data berulang.",
      en: "Heavy reliance on spreadsheets, manual approvals, or repetitive data entry.",
    },
  },
  {
    id: "disconnected-systems",
    label: { id: "Sistem Terpisah & Data Silo", en: "Disconnected Systems & Data Silos" },
    description: {
      id: "Aplikasi berbeda tidak saling terhubung sehingga laporan lambat dan tidak sinkron.",
      en: "Multiple applications operate in isolation, slowing reporting and causing discrepancies.",
    },
  },
  {
    id: "legacy-modernization",
    label: { id: "Sistem Lama Sulit Dikembangkan", en: "Legacy System Constraints" },
    description: {
      id: "Aplikasi eksisting lambat, sulit diubah, atau kurang siap menghadapi pertumbuhan.",
      en: "Existing software is slow, fragile to modify, or unable to scale reliably.",
    },
  },
  {
    id: "new-digital-product",
    label: { id: "Membangun Produk Digital Baru", en: "Launching a New Digital Product" },
    description: {
      id: "Perlu menerjemahkan ide bisnis menjadi platform web, mobile, atau SaaS yang solid.",
      en: "Translating a business concept into a production-ready web, mobile, or SaaS platform.",
    },
  },
  {
    id: "ai-efficiency",
    label: { id: "Kebutuhan Otomatisasi & AI Terukur", en: "Workflow Automation & Applied AI" },
    description: {
      id: "Ingin mempercepat pemrosesan dokumen, layanan, atau pencarian pengetahuan internal.",
      en: "Looking to accelerate document handling, triage, or internal knowledge retrieval.",
    },
  },
];

export const EXPLORER_SOLUTIONS: ExplorerOption[] = [
  { id: "custom-platform", label: { id: "Platform Software / Web Khusus", en: "Custom Web / Software Platform" } },
  { id: "mobile-ecosystem", label: { id: "Aplikasi Mobile & Portal Backend", en: "Mobile App & Backend Ecosystem" } },
  { id: "integration-hub", label: { id: "Integrasi Enterprise & Middleware", en: "Enterprise Integration & Middleware" } },
  { id: "ai-workflow", label: { id: "Otomatisasi Proses & Sistem AI", en: "AI & Workflow Automation System" } },
  { id: "cloud-advisory", label: { id: "Modernisasi Cloud & Advisory Teknis", en: "Cloud Modernization & Technical Advisory" } },
];

export const EXPLORER_REQUIREMENTS: ExplorerOption[] = [
  { id: "rbac-security", label: { id: "Kontrol Akses Peran & Audit Trail", en: "Role-Based Access & Audit Trail" } },
  { id: "erp-api", label: { id: "Integrasi ERP / API Pihak Ketiga", en: "ERP / Third-Party API Integration" } },
  { id: "offline-mobile", label: { id: "Akses Mobile / Operasional Lapangan", en: "Mobile / Field Accessibility" } },
  { id: "analytics-reporting", label: { id: "Dasbor & Pelaporan Real-Time", en: "Real-Time Reporting Dashboard" } },
  { id: "ai-document", label: { id: "Pemrosesan Dokumen / Asisten AI", en: "Document Processing / AI Assistant" } },
  { id: "cloud-scale", label: { id: "Kesiapan Skala Cloud & CI/CD", en: "Cloud Scalability & CI/CD" } },
];

/**
 * Deterministic, configurable rule-based recommendation engine.
 * Transparently computes architecture guidance without pretending to invoke an external AI API.
 */
export function buildSolutionRecommendation(input: {
  industryId: string;
  challengeId: string;
  solutionId: string;
  requirementIds: string[];
}): SolutionRecommendation {
  const { challengeId, solutionId, requirementIds } = input;

  const baseCapabilities: { id: string; en: string }[] = [];
  const addCap = (id: string, en: string) => {
    if (!baseCapabilities.some((c) => c.en === en)) {
      baseCapabilities.push({ id, en });
    }
  };

  let title = {
    id: "Arsitektur Platform Digital Terpadu",
    en: "Unified Custom Digital Platform Architecture",
  };
  let summary = {
    id: "Solusi perangkat lunak khusus berbasis arsitektur modular untuk merapikan alur kerja inti, menjaga keakuratan data, dan mempermudah pengembangan lanjutan.",
    en: "A modular custom software architecture built to streamline core workflows, preserve data accuracy, and support long-term iteration.",
  };
  let architectureNote = {
    id: "Direkomendasikan memulai dengan pemetaan domain operasional, desain kontrak API terstruktur, dan rilis bertahap berbasis prioritas dampak bisnis.",
    en: "Recommended to start with operational domain mapping, explicit API contracts, and phased rollouts anchored to business priorities.",
  };
  let suggestedCategory = "Custom Software Development";

  if (solutionId === "integration-hub" || challengeId === "disconnected-systems") {
    title = {
      id: "Enterprise Integration & Data Orchestration Hub",
      en: "Enterprise Integration & Data Orchestration Hub",
    };
    summary = {
      id: "Lapisan middleware dan orkestrasi API untuk menyatukan sistem ERP, keuangan, operasional, dan aplikasi eksternal tanpa mengganti seluruh sistem sekaligus.",
      en: "An API orchestration and middleware layer unifying ERP, operational, and third-party systems without forcing a risky full-rip replacement.",
    };
    architectureNote = {
      id: "Menggunakan pola event-driven queue, idempotency key, dan audit log terpusat agar setiap sinkronisasi data dapat ditelusuri dan dipulihkan otomatis.",
      en: "Built on event-driven queues, idempotent endpoints, and centralized audit logs so every data sync is traceable and resilient to transient failures.",
    };
    suggestedCategory = "Enterprise Systems & Integration";
    addCap("Enterprise Systems & Integration", "Enterprise Systems & Integration");
    addCap("Arsitektur API & Middleware", "API & Middleware Architecture");
  } else if (solutionId === "ai-workflow" || challengeId === "ai-efficiency") {
    title = {
      id: "Governed AI & Business Process Automation Pipeline",
      en: "Governed AI & Business Process Automation Pipeline",
    };
    summary = {
      id: "Kombinasi orkestrasi alur kerja terstruktur dan kecerdasan buatan terkendali untuk mengotomatisasi pemrosesan dokumen, klasifikasi tugas, atau pencarian pengetahuan internal.",
      en: "Structured workflow automation combined with governed AI pipelines to accelerate document processing, triage, or internal knowledge retrieval.",
    };
    architectureNote = {
      id: "Memisahkan logika bisnis deterministik dari inferensi AI, lengkap dengan verifikasi human-in-the-loop dan batasan akses data organisasi.",
      en: "Separates deterministic business rules from AI inference, pairing human-in-the-loop checkpoints with strict data access boundaries.",
    };
    suggestedCategory = "AI & Business Process Automation";
    addCap("AI & Business Process Automation", "AI & Business Process Automation");
    addCap("Custom Software Development", "Custom Software Development");
  } else if (solutionId === "mobile-ecosystem") {
    title = {
      id: "Connected Mobile & Cloud Backend Ecosystem",
      en: "Connected Mobile & Cloud Backend Ecosystem",
    };
    summary = {
      id: "Ekosistem aplikasi mobile lintas platform yang terhubung erat dengan portal administrasi web dan backend sinkronisasi andal.",
      en: "A cross-platform mobile experience paired with a centralized web operations portal and resilient synchronization backend.",
    };
    architectureNote = {
      id: "Dirancang untuk stabilitas perangkat lapangan melalui caching lokal, sinkronisasi bertahap, serta manajemen sesi yang aman.",
      en: "Engineered for real-world network conditions with local caching, resilient background sync, and hardened session security.",
    };
    suggestedCategory = "Mobile Application Development";
    addCap("Mobile Application Development", "Mobile Application Development");
    addCap("UI/UX & Digital Product Design", "UI/UX & Digital Product Design");
  } else if (solutionId === "cloud-advisory" || challengeId === "legacy-modernization") {
    title = {
      id: "Phased Modernization & Cloud Foundation Blueprint",
      en: "Phased Modernization & Cloud Foundation Blueprint",
    };
    summary = {
      id: "Modernisasi bertahap dari sistem lama menuju arsitektur cloud-native yang terpantau, aman, dan meminimalkan gangguan operasional.",
      en: "Incremental modernization from legacy bottlenecks to an observable, automated cloud-native foundation with minimal operational disruption.",
    };
    architectureNote = {
      id: "Menerapkan strategi strangler-fig untuk memigrasikan modul kritis secara bertahap sambil membangun pipeline CI/CD dan observabilitas.",
      en: "Applies a strangler-fig migration pattern to modernize high-value modules incrementally while establishing automated CI/CD and observability.",
    };
    suggestedCategory = "Cloud Solutions & Infrastructure";
    addCap("Cloud Solutions & Infrastructure", "Cloud Solutions & Infrastructure");
    addCap("IT Consulting & Digital Transformation", "IT Consulting & Digital Transformation");
  } else {
    addCap("Custom Software Development", "Custom Software Development");
    addCap("Web Application Development", "Web Application Development");
    addCap("UI/UX & Digital Product Design", "UI/UX & Digital Product Design");
  }

  // Enrich capabilities based on selected requirements
  if (requirementIds.includes("rbac-security")) {
    addCap("Keamanan Peran (RBAC) & Jejak Audit", "Role Governance (RBAC) & Audit Trails");
  }
  if (requirementIds.includes("erp-api")) {
    addCap("Enterprise Systems & Integration", "Enterprise Systems & Integration");
  }
  if (requirementIds.includes("offline-mobile")) {
    addCap("Mobile Application Development", "Mobile Application Development");
  }
  if (requirementIds.includes("analytics-reporting")) {
    addCap("Dasbor Operasional & Pelaporan Terpadu", "Operational Analytics & Reporting");
  }
  if (requirementIds.includes("ai-document")) {
    addCap("AI & Business Process Automation", "AI & Business Process Automation");
  }
  if (requirementIds.includes("cloud-scale")) {
    addCap("Cloud Solutions & Infrastructure", "Cloud Solutions & Infrastructure");
  }

  const suggestedScope = [
    {
      phase: "Phase 01",
      label: { id: "Discovery & Technical Blueprint", en: "Discovery & Technical Blueprint" },
      detail: {
        id: "Pemetaan alur bisnis, spesifikasi data, evaluasi sistem eksisting, dan prototipe interaktif tervalidasi.",
        en: "Workflow mapping, data specification, existing-system audit, and validated interactive prototypes.",
      },
    },
    {
      phase: "Phase 02",
      label: { id: "Core Engineering & Integration", en: "Core Engineering & Integration" },
      detail: {
        id: "Pembangunan modul inti, integrasi API, pengujian keamanan, serta validasi bersama tim pengguna utama.",
        en: "Core module engineering, API integration, security testing, and iterative validation with key stakeholders.",
      },
    },
    {
      phase: "Phase 03",
      label: { id: "Hardening, Rollout & Evolution", en: "Hardening, Rollout & Evolution" },
      detail: {
        id: "Quality assurance menyeluruh, kesiapan monitoring produksi, pelatihan tim, dan rencana iterasi lanjutan.",
        en: "End-to-end QA, production observability setup, team handover, and post-launch optimization roadmap.",
      },
    },
  ];

  const nextSteps = [
    {
      id: "Kirim ringkasan konfigurasi ini ke tim rekayasa Vinlabs untuk sesi diskusi teknis awal.",
      en: "Share this structured configuration with Vinlabs engineers for an initial technical discovery call.",
    },
    {
      id: "Validasi integrasi sistem eksisting, prioritas modul fase pertama, serta estimasi ruang lingkup.",
      en: "Validate existing system touchpoints, Phase 1 module priorities, and realistic delivery milestones.",
    },
    {
      id: "Terima proposal arsitektur dan rencana pelaksanaan yang transparan sebelum eksekusi dimulai.",
      en: "Receive a clear technical approach and phased implementation plan before committing to build.",
    },
  ];

  return {
    title,
    summary,
    architectureNote,
    capabilities: baseCapabilities,
    suggestedScope,
    nextSteps,
    suggestedCategory,
  };
}
