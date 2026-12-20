import type { LocalizedText } from "@/types/content";

export interface EstimatorPlatform {
  id: string;
  label: LocalizedText;
  description: LocalizedText;
  baseMinIdr: number; // in millions IDR
  baseMaxIdr: number;
  baseWeeksMin: number;
  baseWeeksMax: number;
  teamSummary: LocalizedText;
}

export interface EstimatorFeature {
  id: string;
  label: LocalizedText;
  detail: LocalizedText;
  addMinIdr: number;
  addMaxIdr: number;
  addWeeks: number;
}

export interface EstimatorMultiplier {
  id: string;
  label: LocalizedText;
  detail: LocalizedText;
  costFactor: number;
  timeFactor: number;
}

export const ESTIMATOR_PLATFORMS: EstimatorPlatform[] = [
  {
    id: "corporate-web",
    label: { id: "Corporate Website & CMS", en: "Corporate Website & CMS" },
    description: {
      id: "Website perusahaan premium, SEO optimal, bilingual, dan panel admin CMS.",
      en: "Premium corporate website with SEO architecture, bilingual UX, and custom CMS.",
    },
    baseMinIdr: 18,
    baseMaxIdr: 35,
    baseWeeksMin: 3,
    baseWeeksMax: 5,
    teamSummary: {
      id: "1 UI/UX Designer · 1 Full-Stack Engineer · 1 QA",
      en: "1 UI/UX Designer · 1 Full-Stack Engineer · 1 QA",
    },
  },
  {
    id: "web-app",
    label: { id: "Web Application / Portal SaaS", en: "Web Application / SaaS Portal" },
    description: {
      id: "Aplikasi web kustom untuk operasional internal, portal pelanggan, atau produk SaaS.",
      en: "Custom web platform for internal operations, B2B customer portals, or SaaS products.",
    },
    baseMinIdr: 45,
    baseMaxIdr: 110,
    baseWeeksMin: 6,
    baseWeeksMax: 12,
    teamSummary: {
      id: "1 Solution Architect · 2 Full-Stack Engineers · 1 UI/UX · 1 QA",
      en: "1 Solution Architect · 2 Full-Stack Engineers · 1 UI/UX · 1 QA",
    },
  },
  {
    id: "mobile-app",
    label: { id: "Aplikasi Mobile (Flutter iOS & Android)", en: "Mobile App (Flutter iOS & Android)" },
    description: {
      id: "Aplikasi Android & iOS lintas platform lengkap dengan backend API & rilis Store.",
      en: "Cross-platform Android & iOS mobile app paired with backend APIs and store release.",
    },
    baseMinIdr: 55,
    baseMaxIdr: 135,
    baseWeeksMin: 8,
    baseWeeksMax: 14,
    teamSummary: {
      id: "1 Mobile Engineer (Flutter) · 1 Backend Engineer · 1 UI/UX · 1 QA",
      en: "1 Mobile Engineer (Flutter) · 1 Backend Engineer · 1 UI/UX · 1 QA",
    },
  },
  {
    id: "mini-erp",
    label: { id: "Mini ERP / Sistem Manajemen Bisnis", en: "Mini ERP / Business Operations System" },
    description: {
      id: "Penjualan, quotation/invoice, inventaris, HRIS, dan pelaporan manajemen terpadu.",
      en: "Sales, quotation/invoicing, inventory, HRIS, and unified management reporting.",
    },
    baseMinIdr: 75,
    baseMaxIdr: 175,
    baseWeeksMin: 10,
    baseWeeksMax: 16,
    teamSummary: {
      id: "1 Solution Architect · 2 Backend/Frontend Engineers · 1 UI/UX · 1 QA",
      en: "1 Solution Architect · 2 Backend/Frontend Engineers · 1 UI/UX · 1 QA",
    },
  },
  {
    id: "enterprise-simrs",
    label: { id: "Sistem Enterprise / SIM RS", en: "Enterprise Platform / Hospital SIM RS" },
    description: {
      id: "Sistem skala besar multi-unit dengan integrasi eksternal (BPJS/ERP) & keamanan tinggi.",
      en: "Multi-unit enterprise architecture with external integrations (BPJS/ERP) and hardened security.",
    },
    baseMinIdr: 120,
    baseMaxIdr: 280,
    baseWeeksMin: 14,
    baseWeeksMax: 24,
    teamSummary: {
      id: "1 Principal Architect · 3+ Engineers · 1 UI/UX · 1 DevOps/QA",
      en: "1 Principal Architect · 3+ Engineers · 1 UI/UX · 1 DevOps/QA",
    },
  },
];

export const ESTIMATOR_FEATURES: EstimatorFeature[] = [
  {
    id: "rbac-audit",
    label: { id: "Multi-Role (RBAC) & Audit Log", en: "Multi-Role Access (RBAC) & Audit Log" },
    detail: {
      id: "Hak akses granular per divisi/jabatan serta pencatatan riwayat aktivitas.",
      en: "Granular department permissions with immutable activity audit trails.",
    },
    addMinIdr: 8,
    addMaxIdr: 16,
    addWeeks: 1,
  },
  {
    id: "dashboard-export",
    label: { id: "Dashboard Analitik & Ekspor PDF/Excel", en: "Analytics Dashboard & PDF/Excel Export" },
    detail: {
      id: "Visualisasi grafik performa serta generator laporan PDF, Excel, dan Word.",
      en: "Interactive KPI visualizations with automated PDF, Excel, and Word reports.",
    },
    addMinIdr: 10,
    addMaxIdr: 22,
    addWeeks: 1.5,
  },
  {
    id: "api-integration",
    label: { id: "Integrasi API / Payment / BPJS / ERP", en: "Third-Party API / Payment / BPJS / ERP Sync" },
    detail: {
      id: "Koneksi real-time ke payment gateway, WhatsApp API, BPJS, atau ERP eksisting.",
      en: "Resilient synchronization with payment gateways, WhatsApp API, BPJS, or legacy ERPs.",
    },
    addMinIdr: 15,
    addMaxIdr: 35,
    addWeeks: 2,
  },
  {
    id: "companion-mobile",
    label: { id: "Aplikasi Mobile Pendamping", en: "Companion Mobile App" },
    detail: {
      id: "Tambahan aplikasi mobile untuk tim lapangan, kurir, atau manajemen.",
      en: "Additional mobile client for field teams, sales staff, or executive approvals.",
    },
    addMinIdr: 30,
    addMaxIdr: 65,
    addWeeks: 4,
  },
  {
    id: "ai-automation",
    label: { id: "Integrasi AI & Otomatisasi Dokumen", en: "Applied AI & Document Automation" },
    detail: {
      id: "Asisten pengetahuan internal (RAG), ekstraksi dokumen, atau generator konten AI.",
      en: "Internal knowledge assistant (RAG), document extraction, or governed AI workflows.",
    },
    addMinIdr: 20,
    addMaxIdr: 45,
    addWeeks: 2.5,
  },
  {
    id: "cloud-devops",
    label: { id: "Setup Cloud, CI/CD & Hardening Keamanan", en: "Cloud Setup, CI/CD & Security Hardening" },
    detail: {
      id: "Arsitektur cloud, backup otomatis, monitoring, dan konfigurasi jaringan/VPN.",
      en: "Automated pipelines, backup policies, observability, and network/VPN security.",
    },
    addMinIdr: 10,
    addMaxIdr: 24,
    addWeeks: 1,
  },
];

export const ESTIMATOR_SCALES: EstimatorMultiplier[] = [
  {
    id: "standard",
    label: { id: "Standard (MVP / Tim Internal)", en: "Standard (MVP / Internal Team)" },
    detail: { id: "Fokus pada fitur inti yang cepat rilis dan stabil.", en: "Focused on core workflows for rapid, reliable launch." },
    costFactor: 1.0,
    timeFactor: 1.0,
  },
  {
    id: "growth",
    label: { id: "Growth (Multi-Cabang / Publik)", en: "Growth (Multi-Branch / Public)" },
    detail: { id: "Performa tinggi, UI kustom penuh, dan kesiapan banyak pengguna.", en: "Custom UI system, high concurrency, and multi-site readiness." },
    costFactor: 1.25,
    timeFactor: 1.15,
  },
  {
    id: "enterprise",
    label: { id: "Enterprise (Skala Besar & Kritis)", en: "Enterprise (Mission-Critical Scale)" },
    detail: { id: "Arsitektur modular tingkat lanjut, dokumentasi penuh & SLA ketat.", en: "Advanced modular architecture, full documentation, and strict reliability." },
    costFactor: 1.55,
    timeFactor: 1.3,
  },
];

export const ESTIMATOR_SPEEDS: EstimatorMultiplier[] = [
  {
    id: "normal",
    label: { id: "Jadwal Optimal (Normal)", en: "Optimal Schedule (Standard)" },
    detail: { id: "Keseimbangan terbaik antara efisiensi biaya dan kualitas.", en: "Best balance of budget efficiency and engineering thoroughness." },
    costFactor: 1.0,
    timeFactor: 1.0,
  },
  {
    id: "accelerated",
    label: { id: "Prioritas / Dipercepat (-25% Waktu)", en: "Accelerated Delivery (-25% Timeline)" },
    detail: { id: "Penambahan engineer paralel untuk mengejar target peluncuran cepat.", en: "Parallel engineering tracks to hit an aggressive launch deadline." },
    costFactor: 1.2,
    timeFactor: 0.75,
  },
];

export function calculateEstimate(input: {
  platformId: string;
  featureIds: string[];
  scaleId: string;
  speedId: string;
}) {
  const platform =
    ESTIMATOR_PLATFORMS.find((p) => p.id === input.platformId) || ESTIMATOR_PLATFORMS[0];
  const scale = ESTIMATOR_SCALES.find((s) => s.id === input.scaleId) || ESTIMATOR_SCALES[0];
  const speed = ESTIMATOR_SPEEDS.find((s) => s.id === input.speedId) || ESTIMATOR_SPEEDS[0];
  const features = ESTIMATOR_FEATURES.filter((f) => input.featureIds.includes(f.id));

  const featMinIdr = features.reduce((sum, f) => sum + f.addMinIdr, 0);
  const featMaxIdr = features.reduce((sum, f) => sum + f.addMaxIdr, 0);
  const featWeeks = features.reduce((sum, f) => sum + f.addWeeks, 0);

  const minIdr = Math.round((platform.baseMinIdr + featMinIdr) * scale.costFactor * speed.costFactor);
  const maxIdr = Math.round((platform.baseMaxIdr + featMaxIdr) * scale.costFactor * speed.costFactor);

  // Approximate USD conversion (~Rp 16.000 / USD)
  const minUsdK = Math.max(1, Math.round((minIdr / 16) * 10) / 10);
  const maxUsdK = Math.max(minUsdK + 0.5, Math.round((maxIdr / 16) * 10) / 10);

  const minWeeks = Math.max(2, Math.round((platform.baseWeeksMin + featWeeks) * scale.timeFactor * speed.timeFactor));
  const maxWeeks = Math.max(
    minWeeks + 2,
    Math.round((platform.baseWeeksMax + featWeeks * 1.2) * scale.timeFactor * speed.timeFactor)
  );

  return {
    platform,
    scale,
    speed,
    features,
    minIdr,
    maxIdr,
    minUsdK,
    maxUsdK,
    minWeeks,
    maxWeeks,
  };
}
