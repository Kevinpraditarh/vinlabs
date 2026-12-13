import type { IndustryItem } from "@/types/content";

/**
 * Target industries & domain capabilities.
 * Transparently labeled as target domains / areas of capability until
 * company-approved client case records are published.
 */
export const INDUSTRIES: IndustryItem[] = [
  {
    id: "healthcare",
    code: "IND-01",
    name: { id: "Kesehatan (Healthcare)", en: "Healthcare" },
    statusTag: { id: "Fokus Domain", en: "Target Domain" },
    focusSummary: {
      id: "Sistem manajemen layanan pasien, portal klinik, dan integrasi rekam operasional dengan perhatian ketat pada privasi data.",
      en: "Patient workflow systems, clinic portals, and operational record integrations designed with strict data privacy governance.",
    },
    keySystems: [
      { id: "Portal Pasien & Penjadwalan", en: "Patient Portals & Scheduling" },
      { id: "Integrasi Layanan & Pelaporan", en: "Service & Reporting Integration" },
    ],
  },
  {
    id: "financial-services",
    code: "IND-02",
    name: { id: "Layanan Keuangan", en: "Financial Services" },
    statusTag: { id: "Fokus Domain", en: "Target Domain" },
    focusSummary: {
      id: "Platform onboarding digital, otomatisasi verifikasi, rekonsiliasi transaksi, dan pelaporan dengan jejak audit menyeluruh.",
      en: "Digital onboarding platforms, verification automation, transaction reconciliation, and audit-ready reporting architectures.",
    },
    keySystems: [
      { id: "Alur Persetujuan & Audit Trail", en: "Approval Engines & Audit Trails" },
      { id: "Integrasi Pembayaran & Core API", en: "Payment & Core API Integration" },
    ],
  },
  {
    id: "retail-ecommerce",
    code: "IND-03",
    name: { id: "Ritel & E-Commerce", en: "Retail & E-Commerce" },
    statusTag: { id: "Fokus Domain", en: "Target Domain" },
    focusSummary: {
      id: "Ekosistem omnichannel, sinkronisasi inventaris multi-cabang, katalog digital khusus, dan integrasi loyalitas pelanggan.",
      en: "Omnichannel commerce systems, multi-branch inventory synchronization, custom storefronts, and customer loyalty pipelines.",
    },
    keySystems: [
      { id: "Sinkronisasi Stok & Order", en: "Order & Inventory Orchestration" },
      { id: "Platform Commerce Khusus", en: "Custom Commerce Platforms" },
    ],
  },
  {
    id: "education",
    code: "IND-04",
    name: { id: "Pendidikan", en: "Education" },
    statusTag: { id: "Fokus Domain", en: "Target Domain" },
    focusSummary: {
      id: "Platform pembelajaran digital, manajemen akademik terpadu, serta portal kolaborasi bagi pengajar, siswa, dan administrator.",
      en: "Digital learning platforms, unified academic operations, and collaborative portals for institutions and training organizations.",
    },
    keySystems: [
      { id: "LMS & Manajemen Akademik", en: "LMS & Academic Administration" },
      { id: "Asesmen & Analitik Pembelajaran", en: "Assessment & Learning Analytics" },
    ],
  },
  {
    id: "manufacturing",
    code: "IND-05",
    name: { id: "Manufaktur", en: "Manufacturing" },
    statusTag: { id: "Fokus Domain", en: "Target Domain" },
    focusSummary: {
      id: "Digitalisasi pemantauan produksi, pelacakan kualitas, integrasi rantai pasok, dan dasbor visibilitas pabrik.",
      en: "Production tracking digitalization, quality inspection workflows, supply chain visibility, and plant operational dashboards.",
    },
    keySystems: [
      { id: "Pelacakan Produksi & QC", en: "Production & QC Tracking" },
      { id: "Integrasi ERP & Gudang", en: "ERP & Warehouse Integration" },
    ],
  },
  {
    id: "logistics",
    code: "IND-06",
    name: { id: "Logistik & Distribusi", en: "Logistics & Supply Chain" },
    statusTag: { id: "Fokus Domain", en: "Target Domain" },
    focusSummary: {
      id: "Manajemen pengiriman, aplikasi kurir lapangan berbasis mobile, pelacakan status real-time, dan otomatisasi dokumen pengiriman.",
      en: "Dispatch management, mobile field apps, real-time shipment visibility, and automated logistics documentation.",
    },
    keySystems: [
      { id: "Manajemen Armada & Pengiriman", en: "Fleet & Dispatch Platforms" },
      { id: "Aplikasi Lapangan Offline-First", en: "Offline-First Field Apps" },
    ],
  },
  {
    id: "government-public",
    code: "IND-07",
    name: { id: "Pemerintahan & Layanan Publik", en: "Government & Public Services" },
    statusTag: { id: "Fokus Domain", en: "Target Domain" },
    focusSummary: {
      id: "Portal layanan masyarakat yang aksesibel, digitalisasi perizinan, dan interoperabilitas data lintas unit kerja.",
      en: "Accessible citizen service portals, workflow digitalization, and interoperable data exchange across institutional units.",
    },
    keySystems: [
      { id: "Portal Layanan Publik Aksesibel", en: "Accessible Citizen Service Portals" },
      { id: "Interoperabilitas & Tata Kelola Data", en: "Data Interoperability & Governance" },
    ],
  },
  {
    id: "professional-services",
    code: "IND-08",
    name: { id: "Jasa Profesional", en: "Professional Services" },
    statusTag: { id: "Fokus Domain", en: "Target Domain" },
    focusSummary: {
      id: "Portal klien eksklusif, otomatisasi dokumen kontrak, manajemen proyek internal, dan repositori pengetahuan perusahaan.",
      en: "Client collaboration portals, contract & document automation, engagement tracking, and governed internal knowledge bases.",
    },
    keySystems: [
      { id: "Portal Klien & Manajemen Dokumen", en: "Client Portals & Document Systems" },
      { id: "Otomatisasi Alur Kerja & Pengetahuan", en: "Workflow & Knowledge Automation" },
    ],
  },
];
