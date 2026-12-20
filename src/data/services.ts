import type { ServiceItem } from "@/types/content";

/**
 * Editable capability catalog.
 * Proposed service categories aligned to Vinslab' core engineering practice.
 * Update or reorder entries here to reflect current service offerings.
 */
export const SERVICES: ServiceItem[] = [
  {
    id: "custom-software",
    code: "CAP-01",
    slug: "custom-software-development",
    visualType: "custom-software",
    universeNodeId: "software-engineering",
    title: {
      id: "Custom Software Development",
      en: "Custom Software Development",
    },
    shortDescription: {
      id: "Pengembangan perangkat lunak khusus yang dirancang presisi mengikuti proses bisnis, aturan operasional, dan target jangka panjang organisasi Anda.",
      en: "Bespoke software engineered from the ground up to fit your unique business logic, operational workflows, and long-term roadmap.",
    },
    problemsSolved: [
      {
        id: "Proses inti perusahaan tidak lagi terakomodasi oleh perangkat lunak generik atau spreadsheet manual.",
        en: "Core business processes have outgrown off-the-shelf tools or manual spreadsheet workflows.",
      },
      {
        id: "Sistem lama (legacy) yang lambat, sulit dimodifikasi, dan menghambat inovasi produk.",
        en: "Rigid legacy systems that slow down operations and block product evolution.",
      },
    ],
    capabilities: [
      { id: "Arsitektur Modular & Domain-Driven", en: "Modular & Domain-Driven Architecture" },
      { id: "API & Layanan Backend Berkinerja Tinggi", en: "High-Reliability Backend & API Services" },
      { id: "Modernisasi Aplikasi Legacy", en: "Legacy System Modernization" },
      { id: "Pengujian Otomatis & Dokumentasi Teknis", en: "Automated Testing & Technical Documentation" },
    ],
    ctaLabel: {
      id: "Diskusikan Kebutuhan Software",
      en: "Discuss Software Architecture",
    },
  },
  {
    id: "web-application",
    code: "CAP-02",
    slug: "web-application-development",
    visualType: "web-app",
    universeNodeId: "software-engineering",
    title: {
      id: "Web Application Development",
      en: "Web Application Development",
    },
    shortDescription: {
      id: "Aplikasi web modern, cepat, dan responsif—mulai dari portal pelanggan, platform SaaS, hingga sistem operasional internal berbasis browser.",
      en: "Modern, resilient web applications—ranging from customer portals and SaaS platforms to mission-critical internal operational tools.",
    },
    problemsSolved: [
      {
        id: "Aplikasi web terasa lambat, kurang responsif di perangkat mobile, atau sulit dikelola tim.",
        en: "Slow web interfaces, inconsistent responsive behavior, or hard-to-maintain frontend codebases.",
      },
      {
        id: "Kebutuhan platform web terpusat dengan kontrol akses peran (RBAC) dan performa tinggi.",
        en: "Need for centralized web platforms with structured role-based access control and reliable performance.",
      },
    ],
    capabilities: [
      { id: "Full-Stack TypeScript, React & Next.js", en: "Full-Stack TypeScript, React & Next.js" },
      { id: "Portal Pelanggan & Platform SaaS Multi-Tenant", en: "Customer Portals & Multi-Tenant SaaS" },
      { id: "Optimasi Core Web Vitals & Aksesibilitas", en: "Core Web Vitals & Accessibility Engineering" },
      { id: "Dasbor Analitik & Manajemen Operasional", en: "Operational Management & Reporting Portals" },
    ],
    ctaLabel: {
      id: "Rencanakan Aplikasi Web",
      en: "Scope a Web Application",
    },
  },
  {
    id: "mobile-application",
    code: "CAP-03",
    slug: "mobile-application-development",
    visualType: "mobile-app",
    universeNodeId: "product-design",
    title: {
      id: "Mobile Application Development",
      en: "Mobile Application Development",
    },
    shortDescription: {
      id: "Aplikasi mobile lintas platform dan native untuk operasional lapangan, layanan pelanggan, maupun ekosistem produk digital.",
      en: "Cross-platform and native mobile applications engineered for field operations, customer engagement, and connected product ecosystems.",
    },
    problemsSolved: [
      {
        id: "Tim lapangan kesulitan mengakses data real-time atau mencatat aktivitas saat koneksi terbatas.",
        en: "Field teams struggle with delayed reporting or unstable connectivity during daily operations.",
      },
      {
        id: "Pengalaman mobile pelanggan belum konsisten dan terputus dari sistem backend utama.",
        en: "Fragmented mobile experiences disconnected from core backend operations.",
      },
    ],
    capabilities: [
      { id: "Pengembangan Lintas Platform (iOS & Android)", en: "Cross-Platform Engineering (iOS & Android)" },
      { id: "Arsitektur Offline-First & Sinkronisasi Data", en: "Offline-First & Background Sync" },
      { id: "Integrasi Notifikasi, Kamera & Lokasi", en: "Native Device, Push & Telemetry Integration" },
      { id: "Kesiapan Rilis App Store & Play Store", en: "App Store & Play Store Release Readiness" },
    ],
    ctaLabel: {
      id: "Konsultasi Aplikasi Mobile",
      en: "Plan Your Mobile App",
    },
  },
  {
    id: "enterprise-integration",
    code: "CAP-04",
    slug: "enterprise-systems-integration",
    visualType: "enterprise-integration",
    universeNodeId: "enterprise-solutions",
    title: {
      id: "Enterprise Systems & Integration",
      en: "Enterprise Systems & Integration",
    },
    shortDescription: {
      id: "Menghubungkan sistem ERP, CRM, keuangan, inventaris, dan layanan pihak ketiga menjadi alur data yang konsisten dan terorkestrasi.",
      en: "Unifying ERP, CRM, finance, inventory, and third-party services into reliable, synchronized enterprise data pipelines.",
    },
    problemsSolved: [
      {
        id: "Data tersebar di berbagai sistem terpisah (data silo) sehingga memicu input berulang dan kesalahan manual.",
        en: "Siloed systems creating duplicate manual data entry, reconciliation delays, and reporting inconsistencies.",
      },
      {
        id: "Integrasi antar-aplikasi rapuh dan tidak memiliki pencatatan audit saat terjadi kegagalan transaksi.",
        en: "Fragile point-to-point integrations lacking retry resilience or audit visibility.",
      },
    ],
    capabilities: [
      { id: "Arsitektur API Gateway & Middleware", en: "API Gateway & Middleware Architecture" },
      { id: "Integrasi ERP, Pembayaran & Logistik", en: "ERP, Payment & Logistics Integrations" },
      { id: "Event-Driven Messaging & Antrean Andal", en: "Event-Driven Queues & Resilient Sync" },
      { id: "Single Sign-On (SSO) & Audit Logging", en: "Identity Federation (SSO) & Audit Trails" },
    ],
    ctaLabel: {
      id: "Petakan Integrasi Sistem",
      en: "Map System Integration",
    },
  },
  {
    id: "ai-automation",
    code: "CAP-05",
    slug: "ai-business-process-automation",
    visualType: "ai-automation",
    universeNodeId: "artificial-intelligence",
    title: {
      id: "AI & Business Process Automation",
      en: "AI & Business Process Automation",
    },
    shortDescription: {
      id: "Penerapan kecerdasan buatan yang terukur dan otomatisasi alur kerja untuk mempercepat pemrosesan dokumen, pencarian pengetahuan, dan keputusan operasional.",
      en: "Pragmatic artificial intelligence and workflow automation to accelerate document processing, internal knowledge retrieval, and operational workflows.",
    },
    problemsSolved: [
      {
        id: "Tim menghabiskan waktu berjam-jam untuk tugas administratif berulang, klasifikasi dokumen, dan penyusunan laporan.",
        en: "Teams spend excessive hours on repetitive triage, manual document extraction, and routine reporting.",
      },
      {
        id: "Pengetahuan internal dan dokumen perusahaan sulit ditemukan secara cepat oleh tim terkait.",
        en: "Critical internal knowledge stays trapped across unstructured documents and scattered folders.",
      },
    ],
    capabilities: [
      { id: "Otomatisasi Alur Kerja & Ekstraksi Dokumen", en: "Workflow Automation & Document Processing" },
      { id: "Asisten Pengetahuan Internal (RAG) Terkendali", en: "Governed Internal Knowledge Assistants (RAG)" },
      { id: "Integrasi Model AI dengan Guardrail & Evaluasi", en: "AI Integration with Guardrails & Evaluation" },
      { id: "Analitik Prediktif & Pendukung Keputusan", en: "Decision-Support & Structured Data Pipelines" },
    ],
    ctaLabel: {
      id: "Eksplorasi Otomatisasi & AI",
      en: "Explore AI & Automation",
    },
  },
  {
    id: "cloud-infrastructure",
    code: "CAP-06",
    slug: "cloud-solutions-infrastructure",
    visualType: "cloud-infra",
    universeNodeId: "cloud-infrastructure",
    title: {
      id: "Cloud Solutions & Infrastructure",
      en: "Cloud Solutions & Infrastructure",
    },
    shortDescription: {
      id: "Fondasi cloud yang tangguh, terotomatisasi, dan terpantau untuk menjaga ketersediaan sistem, efisiensi biaya, dan keamanan operasional.",
      en: "Resilient, automated, and observable cloud foundations designed for high availability, cost discipline, and operational security.",
    },
    problemsSolved: [
      {
        id: "Proses deployment manual yang rawan downtime dan sulit ditelusuri ketika terjadi insiden.",
        en: "Manual deployment procedures prone to downtime and slow incident recovery.",
      },
      {
        id: "Infrastruktur tidak siap menghadapi lonjakan trafik atau biaya cloud meningkat tanpa kendali.",
        en: "Infrastructure unable to scale cleanly under load or suffering from unmonitored cloud spend.",
      },
    ],
    capabilities: [
      { id: "Arsitektur Cloud & Containerization", en: "Cloud Architecture & Containerization" },
      { id: "CI/CD Pipeline & Infrastructure as Code", en: "CI/CD Pipelines & Infrastructure as Code" },
      { id: "Monitoring, Logging & Observabilitas", en: "Monitoring, Logging & Observability" },
      { id: "Strategi Backup, Keamanan & Pemulihan", en: "Backup, Hardening & Disaster Recovery" },
    ],
    ctaLabel: {
      id: "Evaluasi Infrastruktur Cloud",
      en: "Review Cloud Readiness",
    },
  },
  {
    id: "product-design",
    code: "CAP-07",
    slug: "ui-ux-digital-product-design",
    visualType: "product-design",
    universeNodeId: "product-design",
    title: {
      id: "UI/UX & Digital Product Design",
      en: "UI/UX & Digital Product Design",
    },
    shortDescription: {
      id: "Perancangan antarmuka, alur interaksi, dan design system yang memperjelas kompleksitas teknis menjadi pengalaman produk yang intuitif.",
      en: "Interface architecture, interaction design, and scalable design systems that translate complex technical workflows into clear human experiences.",
    },
    problemsSolved: [
      {
        id: "Pengguna kesulitan memahami fitur sistem sehingga adopsi aplikasi rendah dan beban dukungan meningkat.",
        en: "Complex interfaces cause low user adoption, training overhead, and avoidable operational errors.",
      },
      {
        id: "Tampilan produk tidak konsisten antar modul karena tidak memiliki design system terstandar.",
        en: "Inconsistent product interfaces across modules due to the absence of a unified design system.",
      },
    ],
    capabilities: [
      { id: "Riset Pengguna & Arsitektur Informasi", en: "User Research & Information Architecture" },
      { id: "Prototipe Interaktif & Validasi Alur", en: "Interactive Prototyping & Flow Validation" },
      { id: "Design System Terintegrasi ke Kode", en: "Engineering-Aligned Design Systems" },
      { id: "Desain Aksesibel (WCAG 2.2 AA)", en: "Accessible Interface Design (WCAG 2.2 AA)" },
    ],
    ctaLabel: {
      id: "Rancang Pengalaman Produk",
      en: "Design Your Digital Product",
    },
  },
  {
    id: "it-consulting",
    code: "CAP-08",
    slug: "it-consulting-digital-transformation",
    visualType: "it-consulting",
    universeNodeId: "data-integration",
    title: {
      id: "IT Consulting & Digital Transformation",
      en: "IT Consulting & Digital Transformation",
    },
    shortDescription: {
      id: "Pendampingan strategis untuk menyusun peta jalan teknologi, audit arsitektur, dan prioritas investasi digital sebelum eksekusi dimulai.",
      en: "Strategic technical advisory to define technology roadmaps, audit existing architectures, and prioritize digital initiatives before execution begins.",
    },
    problemsSolved: [
      {
        id: "Ketidakpastian menentukan prioritas sistem yang perlu dibangun terlebih dahulu atau dipilih dari vendor.",
        en: "Uncertainty around build-vs-buy choices, sequencing initiatives, and aligning stakeholders on technical direction.",
      },
      {
        id: "Risiko pembengkakan biaya proyek karena spesifikasi teknis dan cakupan belum matang sejak awal.",
        en: "Risk of budget overrun caused by ambiguous technical specifications and unvalidated assumptions.",
      },
    ],
    capabilities: [
      { id: "Audit Arsitektur & Kesiapan Digital", en: "Architecture Audit & Digital Readiness" },
      { id: "Penyusunan Roadmap Transformasi Bertahap", en: "Phased Digital Transformation Roadmaps" },
      { id: "Blueprint Teknis & Evaluasi Risiko", en: "Technical Blueprints & Risk Assessment" },
      { id: "Pendampingan Pemilihan Stack & Tata Kelola", en: "Stack Governance & Engineering Advisory" },
    ],
    ctaLabel: {
      id: "Jadwalkan Sesi Advisory",
      en: "Schedule an Advisory Session",
    },
  },
];
