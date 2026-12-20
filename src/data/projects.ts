import type { CaseStudy } from "@/types/content";

/**
 * Editable portfolio & case studies catalog.
 * IMPORTANT: All entries below are clearly flagged as SAMPLE CASE STUDY TEMPLATES
 * for replacement with company-verified client projects prior to commercial launch.
 * Zero fabricated client names, logos, metrics, or testimonials.
 */
export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "enterprise-operations-unification-blueprint",
    code: "CS-01",
    isSampleTemplate: true,
    sampleNotice: {
      id: "STUDI KASUS SAMPEL — TEMPLATE DAPAT DIEDIT. Ganti dengan proyek klien Vinslab yang telah terverifikasi sebelum publikasi komersial.",
      en: "SAMPLE CASE STUDY — EDITABLE TEMPLATE. Replace with verified Vinslab client project details before commercial publication.",
    },
    title: {
      id: "Platform Orkestrasi Operasional & Integrasi Multi-Unit",
      en: "Multi-Unit Operations & Integration Orchestration Platform",
    },
    industry: {
      id: "Logistik & Distribusi (Contoh Sektor)",
      en: "Logistics & Distribution (Sample Sector)",
    },
    engagementType: {
      id: "Arsitektur Referensi // Enterprise Integration",
      en: "Reference Architecture // Enterprise Integration",
    },
    overview: {
      id: "Contoh struktur studi kasus untuk proyek penyatuan sistem pemesanan, gudang, dan pengiriman yang sebelumnya berjalan terpisah antar-unit operasional.",
      en: "A structured sample case study demonstrating how Vinslab approaches unifying disconnected order, warehouse, and dispatch operations into a single orchestrated platform.",
    },
    challenge: {
      id: "Organisasi dengan banyak titik operasional sering menghadapi duplikasi input data antara sistem ERP, pencatatan gudang, dan tim lapangan. Ketidaksinkronan status memperlambat rekonsiliasi harian serta menyulitkan manajemen melihat kondisi operasional secara utuh.",
      en: "Multi-site operations frequently struggle with duplicated data entry across ERP records, warehouse logs, and field updates. Desynchronized statuses delay daily reconciliation and prevent leadership from maintaining an accurate real-time view.",
    },
    solutionApproach: {
      id: "Merancang lapisan middleware berbasis event-driven dan portal operasional web terpadu. Setiap perubahan status divalidasi melalui kontrak API terstandar, dilengkapi antrean retry otomatis, kontrol akses peran (RBAC), serta pencatatan audit menyeluruh.",
      en: "Design an event-driven integration layer paired with a unified web operations portal. Every status transition passes through versioned API contracts with automated retry queues, role-based access control, and immutable audit trails.",
    },
    techStack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Redis", "Docker", "OpenAPI"],
    implementationProcess: [
      {
        stage: "01",
        title: { id: "Audit Alur & Pemetaan Kontrak Data", en: "Workflow Audit & Data Contract Mapping" },
        detail: {
          id: "Mengidentifikasi sumber kebenaran data (source of truth) di setiap unit serta mendokumentasikan skema integrasi antar-sistem.",
          en: "Identify authoritative data sources across units and formalize canonical schemas for cross-system synchronization.",
        },
      },
      {
        stage: "02",
        title: { id: "Pengembangan Middleware & Portal Web", en: "Middleware & Web Portal Engineering" },
        detail: {
          id: "Membangun layanan sinkronisasi idempoten dan antarmuka operasional yang responsif untuk desktop maupun tablet.",
          en: "Build idempotent synchronization services alongside a responsive operational dashboard tailored for desktop and tablet workflows.",
        },
      },
      {
        stage: "03",
        title: { id: "Uji Beban, Observabilitas & Rollout Bertahap", en: "Verification, Observability & Phased Rollout" },
        detail: {
          id: "Menerapkan pemantauan error dan peluncuran per unit operasional guna meminimalkan risiko gangguan bisnis.",
          en: "Deploy telemetry dashboards and roll out incrementally per operational site to minimize transition risk.",
        },
      },
    ],
    expectedOutcomes: [
      {
        id: "[Placeholder Metrik Terverifikasi: Isi dampak terukur setelah proyek nyata selesai dan disetujui klien]",
        en: "[Verified Metric Placeholder: Populate measured business outcomes once a real client engagement is completed and approved]",
      },
      {
        id: "Target arsitektur: menghilangkan entri data ganda antar-departemen dan menghadirkan visibilitas status terpusat.",
        en: "Architectural objective: eliminate duplicate manual re-entry across departments and establish single-source status visibility.",
      },
    ],
    architectureHighlights: [
      { id: "Sinkronisasi idempoten dengan dead-letter queue", en: "Idempotent sync pipelines with dead-letter queues" },
      { id: "Kontrol akses granular berbasis peran & cabang", en: "Granular role and branch-scoped access control" },
      { id: "Audit log tidak dapat diubah untuk setiap transaksi", en: "Append-only audit trail for operational accountability" },
    ],
    visualAccent: "nodes",
  },
  {
    slug: "intelligent-document-workflow-automation-template",
    code: "CS-02",
    isSampleTemplate: true,
    sampleNotice: {
      id: "STUDI KASUS SAMPEL — TEMPLATE DAPAT DIEDIT. Ganti dengan proyek klien Vinslab yang telah terverifikasi sebelum publikasi komersial.",
      en: "SAMPLE CASE STUDY — EDITABLE TEMPLATE. Replace with verified Vinslab client project details before commercial publication.",
    },
    title: {
      id: "Otomatisasi Pemrosesan Dokumen & Asisten Pengetahuan Internal",
      en: "Governed Document Processing & Internal Knowledge Assistant",
    },
    industry: {
      id: "Layanan Keuangan & Jasa Profesional (Contoh Sektor)",
      en: "Financial & Professional Services (Sample Sector)",
    },
    engagementType: {
      id: "Arsitektur Referensi // AI & Process Automation",
      en: "Reference Architecture // AI & Process Automation",
    },
    overview: {
      id: "Template studi kasus yang menggambarkan pendekatan Vinslab dalam merancang otomatisasi dokumen dan pencarian pengetahuan berbasis AI yang tetap mematuhi batasan keamanan data internal.",
      en: "A reference case study template illustrating Vinslab' engineering approach to document extraction and internal knowledge assistants with strict governance controls.",
    },
    challenge: {
      id: "Tim operasional dan analis sering memproses ratusan dokumen kontrak, SOP, dan formulir semi-terstruktur secara manual. Pencarian informasi lintas arsip memakan waktu lama dan berisiko terlewatnya detail penting.",
      en: "Operations and advisory teams often process large volumes of contracts, SOPs, and semi-structured forms manually. Cross-referencing scattered archives slows turnaround and increases oversight risk.",
    },
    solutionApproach: {
      id: "Membangun pipeline ekstraksi dokumen terstruktur yang dipadukan dengan indeks pencarian semantik internal (RAG), sitasi sumber otomatis, serta antarmuka tinjauan human-in-the-loop sebelum data masuk ke sistem inti.",
      en: "Engineer a structured document ingestion pipeline paired with permission-aware semantic retrieval (RAG), mandatory source citations, and human-in-the-loop review queues prior to downstream commitment.",
    },
    techStack: ["TypeScript", "Next.js", "Python", "PostgreSQL", "Vector Search", "REST API"],
    implementationProcess: [
      {
        stage: "01",
        title: { id: "Klasifikasi Dokumen & Batasan Keamanan", en: "Document Taxonomy & Security Boundaries" },
        detail: {
          id: "Menentukan skema ekstraksi, sensitivitas dokumen, dan aturan isolasi akses per peran pengguna.",
          en: "Define extraction schemas, document sensitivity tiers, and per-role retrieval access controls.",
        },
      },
      {
        stage: "02",
        title: { id: "Pipeline Ekstraksi & Evaluasi Akurasi", en: "Extraction Pipeline & Accuracy Evaluation" },
        detail: {
          id: "Menguji konsistensi hasil ekstraksi terhadap kumpulan sampel dokumen dan menyiapkan mekanisme koreksi manual.",
          en: "Benchmark extraction consistency on representative samples and build deterministic validation rules with manual override UI.",
        },
      },
      {
        stage: "03",
        title: { id: "Integrasi ke Alur Kerja Eksisting", en: "Integration into Existing Workflows" },
        detail: {
          id: "Menghubungkan data terverifikasi langsung ke sistem manajemen dokumen atau ERP perusahaan melalui API aman.",
          en: "Route verified outputs straight into downstream document repositories or ERP systems via authenticated APIs.",
        },
      },
    ],
    expectedOutcomes: [
      {
        id: "[Placeholder Metrik Terverifikasi: Isi waktu pemrosesan atau penghematan nyata setelah pengukuran di produksi]",
        en: "[Verified Metric Placeholder: Populate verified cycle-time improvements once measured in production]",
      },
      {
        id: "Target arsitektur: setiap jawaban AI selalu menyertakan rujukan dokumen sumber dan menghormati hak akses pengguna.",
        en: "Architectural objective: every AI-assisted output includes verifiable source citations and enforces user-level permissions.",
      },
    ],
    architectureHighlights: [
      { id: "Sitasi sumber wajib untuk mencegah klaim tanpa dasar", en: "Mandatory document citations for auditability" },
      { id: "Antrean verifikasi human-in-the-loop", en: "Structured human-in-the-loop review workflows" },
      { id: "Pemisahan izin akses dokumen pada level kueri", en: "Permission-aware retrieval filtering at query time" },
    ],
    visualAccent: "layers",
  },
  {
    slug: "modular-customer-portal-saas-blueprint",
    code: "CS-03",
    isSampleTemplate: true,
    sampleNotice: {
      id: "STUDI KASUS SAMPEL — TEMPLATE DAPAT DIEDIT. Ganti dengan proyek klien Vinslab yang telah terverifikasi sebelum publikasi komersial.",
      en: "SAMPLE CASE STUDY — EDITABLE TEMPLATE. Replace with verified Vinslab client project details before commercial publication.",
    },
    title: {
      id: "Portal Pelanggan B2B & Sistem Layanan Mandiri Multi-Tenant",
      en: "Multi-Tenant B2B Customer Portal & Self-Service Platform",
    },
    industry: {
      id: "Ritel, Manufaktur & Layanan B2B (Contoh Sektor)",
      en: "Retail, Manufacturing & B2B Services (Sample Sector)",
    },
    engagementType: {
      id: "Arsitektur Referensi // Web & Product Engineering",
      en: "Reference Architecture // Web & Product Engineering",
    },
    overview: {
      id: "Template studi kasus untuk pembangunan portal B2B modern yang menyatukan katalog khusus, pelacakan pesanan, penagihan, dan dukungan pelanggan dalam satu antarmuka berkinerja tinggi.",
      en: "A sample case study template detailing how Vinslab architects B2B self-service portals unifying custom catalogs, order tracking, invoicing, and client communication.",
    },
    challenge: {
      id: "Interaksi B2B yang bergantung pada email dan pesan instan membuat pelacakan status pesanan, dokumen tagihan, dan riwayat permintaan pelanggan tidak terstruktur serta membebani tim layanan.",
      en: "B2B customer workflows scattered across email threads and messaging apps create opaque order tracking, billing friction, and high support overhead.",
    },
    solutionApproach: {
      id: "Merancang portal web berbasis Next.js dengan isolasi data multi-tenant, design system yang konsisten, performa tinggi di desktop maupun mobile, serta integrasi API ke sistem inventaris dan penagihan.",
      en: "Architect a Next.js web platform with strict multi-tenant data isolation, an engineering-aligned design system, responsive mobile accessibility, and live inventory/billing API sync.",
    },
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "OAuth 2.0"],
    implementationProcess: [
      {
        stage: "01",
        title: { id: "Riset Alur Pelanggan & Prototipe UI/UX", en: "Customer Journey Research & UI/UX Prototyping" },
        detail: {
          id: "Memetakan tugas paling sering dilakukan pelanggan B2B dan memvalidasi alur melalui prototipe interaktif.",
          en: "Map high-frequency B2B tasks and validate navigation and information hierarchy with interactive prototypes.",
        },
      },
      {
        stage: "02",
        title: { id: "Design System & Pengembangan Multi-Tenant", en: "Design System & Multi-Tenant Engineering" },
        detail: {
          id: "Membangun pustaka komponen terstandar serta lapisan autentikasi dan isolasi tenant pada tingkat database.",
          en: "Build reusable UI tokens alongside authenticated tenant isolation at both API and database layers.",
        },
      },
      {
        stage: "03",
        title: { id: "Optimasi Performa & Kesiapan Produksi", en: "Performance Optimization & Production Launch" },
        detail: {
          id: "Memastikan waktu muat cepat, aksesibilitas antarmuka, serta dokumentasi operasional lengkap bagi tim internal.",
          en: "Verify Core Web Vitals, accessibility compliance, and complete operational handover documentation.",
        },
      },
    ],
    expectedOutcomes: [
      {
        id: "[Placeholder Metrik Terverifikasi: Isi tingkat adopsi portal atau penurunan tiket dukungan setelah implementasi nyata]",
        en: "[Verified Metric Placeholder: Populate verified portal adoption or support deflection figures after live rollout]",
      },
      {
        id: "Target arsitektur: pengalaman layanan mandiri B2B yang cepat, transparan, dan siap menerima penambahan modul baru.",
        en: "Architectural objective: fast, transparent B2B self-service ready for incremental module expansion.",
      },
    ],
    architectureHighlights: [
      { id: "Isolasi tenant ketat pada lapisan API & data", en: "Strict multi-tenant isolation across API and storage" },
      { id: "Design system modular siap lintas produk", en: "Modular design system built for cross-product reuse" },
      { id: "Standar aksesibilitas & performa web modern", en: "WCAG-conscious interface with optimized Core Web Vitals" },
    ],
    visualAccent: "grid",
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((item) => item.slug === slug);
}
