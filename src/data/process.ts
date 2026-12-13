import type { ProcessStep } from "@/types/content";

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: { id: "Discover", en: "Discover" },
    summary: {
      id: "Memahami tujuan bisnis, realitas operasional, kebutuhan pemangku kepentingan, dan kendala sistem yang ada.",
      en: "Understand business goals, operational realities, stakeholder requirements, and existing system constraints.",
    },
    deliverables: [
      { id: "Pemetaan Kebutuhan & Prioritas", en: "Requirements & Priority Mapping" },
      { id: "Audit Proses & Sistem Eksisting", en: "Existing System & Workflow Audit" },
    ],
  },
  {
    number: "02",
    title: { id: "Strategize", en: "Strategize" },
    summary: {
      id: "Menyusun strategi teknis, arsitektur solusi, pemilihan teknologi yang tepat guna, dan rencana eksekusi bertahap.",
      en: "Develop a pragmatic technical strategy, solution architecture, stack selection, and phased delivery roadmap.",
    },
    deliverables: [
      { id: "Blueprint Arsitektur Solusi", en: "Solution Architecture Blueprint" },
      { id: "Cakupan & Peta Jalan Bertahap", en: "Phased Scope & Delivery Plan" },
    ],
  },
  {
    number: "03",
    title: { id: "Design", en: "Design" },
    summary: {
      id: "Merancang pengalaman pengguna yang intuitif, struktur data, dan spesifikasi teknis yang tervalidasi sebelum pengembangan.",
      en: "Craft intuitive user experiences, validated prototypes, data models, and technical blueprints before full build.",
    },
    deliverables: [
      { id: "Prototipe Interaktif & Design System", en: "Interactive Prototypes & Design System" },
      { id: "Kontrak API & Skema Data", en: "API Contracts & Data Schema" },
    ],
  },
  {
    number: "04",
    title: { id: "Engineer", en: "Engineer" },
    summary: {
      id: "Membangun, mengintegrasikan, dan menguji solusi secara iteratif dengan standar kualitas kode dan keamanan yang konsisten.",
      en: "Build, integrate, and verify the solution iteratively with disciplined code review, testing, and security checks.",
    },
    deliverables: [
      { id: "Iterasi Rilis Terukur", en: "Structured Sprint Releases" },
      { id: "Pengujian Fungsional & Integrasi", en: "Automated & Integration Testing" },
    ],
  },
  {
    number: "05",
    title: { id: "Deploy", en: "Deploy" },
    summary: {
      id: "Meluncurkan solusi ke lingkungan produksi melalui jaminan mutu menyeluruh, pemantauan aktif, dan kesiapan operasional.",
      en: "Launch to production with rigorous quality assurance, observability instrumentation, and operational handover.",
    },
    deliverables: [
      { id: "Quality Assurance & Hardening", en: "QA Sign-Off & Security Hardening" },
      { id: "Pipeline Rilis & Dokumentasi Operasional", en: "Release Pipeline & Runbooks" },
    ],
  },
  {
    number: "06",
    title: { id: "Evolve", en: "Evolve" },
    summary: {
      id: "Memelihara keandalan sistem, mengoptimalkan performa berdasarkan penggunaan nyata, dan mengembangkan kapabilitas baru.",
      en: "Maintain reliability, optimize performance using real-world telemetry, and evolve capabilities as your business scales.",
    },
    deliverables: [
      { id: "Pemantauan & Pemeliharaan Berkelanjutan", en: "Continuous Monitoring & Maintenance" },
      { id: "Iterasi Fitur & Skalabilitas", en: "Feature Evolution & Scaling" },
    ],
  },
];
