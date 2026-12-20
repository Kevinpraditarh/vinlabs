import type { LocalizedText } from "@/types/content";

/**
 * Trust & Credibility content.
 * Strictly avoids fabricating logos, testimonials, certifications, or partnerships.
 * Authentic engineering & security commitments are paired with clearly marked
 * editable slots ready to be populated once company-approved assets exist.
 */
export const ENGINEERING_COMMITMENTS: {
  code: string;
  title: LocalizedText;
  description: LocalizedText;
}[] = [
  {
    code: "SEC-01",
    title: { id: "Validasi & Proteksi Berlapis", en: "Layered Validation & Hardening" },
    description: {
      id: "Validasi ketat di sisi server, prinsip least-privilege, dan perlindungan kredensial melalui environment terisolasi.",
      en: "Strict server-side validation, least-privilege access control, and isolated server-only secret management.",
    },
  },
  {
    code: "ENG-02",
    title: { id: "Standar Kualitas Kode & Dokumentasi", en: "Code Quality & Documentation Discipline" },
    description: {
      id: "Arsitektur bertipe kuat (strict typing), code review terstruktur, dan dokumentasi teknis yang memudahkan serah terima.",
      en: "Strict type safety, structured peer reviews, and practical technical documentation for smooth handover.",
    },
  },
  {
    code: "OPS-03",
    title: { id: "Kesiapan Observabilitas & Pemeliharaan", en: "Observability & Maintainability" },
    description: {
      id: "Setiap sistem produksi dirancang dengan logging terstruktur, pelacakan kesalahan, dan rencana pemulihan yang jelas.",
      en: "Production deployments are designed with structured logging, error diagnostics, and clear recovery procedures.",
    },
  },
  {
    code: "GOV-04",
    title: { id: "Kepemilikan & Transparansi Penuh", en: "Full Ownership & Transparent Delivery" },
    description: {
      id: "Tidak ada vendor lock-in terselubung. Klien memahami arsitektur, progres sprint, dan struktur biaya secara terbuka.",
      en: "No hidden vendor lock-in. Clients retain clarity over architecture, sprint milestones, and codebase ownership.",
    },
  },
];

export const VERIFIED_CREDIBILITY_SLOTS: {
  id: string;
  category: LocalizedText;
  status: LocalizedText;
  guidance: LocalizedText;
}[] = [
  {
    id: "client-logos",
    category: { id: "Logo Klien Terverifikasi", en: "Verified Client Logos" },
    status: { id: "Slot Siap Diisi (Menunggu Persetujuan Klien)", en: "Ready for Approved Client Assets" },
    guidance: {
      id: "Tambahkan logo mitra atau klien yang telah memberikan izin publikasi resmi di src/data/trust.ts.",
      en: "Populate logos of organizations that have granted formal display approval in src/data/trust.ts.",
    },
  },
  {
    id: "testimonials",
    category: { id: "Testimoni Klien Resmi", en: "Verified Client Testimonials" },
    status: { id: "Slot Siap Diisi (Tanpa Kutipan Fiktif)", en: "Ready for Authentic Quotes" },
    guidance: {
      id: "Menampilkan kutipan asli beserta nama & jabatan terverifikasi setelah proyek disetujui untuk dipublikasikan.",
      en: "Displays genuine client quotes with verified attribution once publication consent is confirmed.",
    },
  },
  {
    id: "partnerships",
    category: { id: "Kemitraan Teknologi & Sertifikasi", en: "Technology Partnerships & Certifications" },
    status: { id: "Slot Siap Diisi (Hanya Kredensial Resmi)", en: "Ready for Official Credentials" },
    guidance: {
      id: "Hanya menampilkan kemitraan resmi (cloud/platform) atau sertifikasi aktif yang dimiliki Vinslab Teknologi Indonesia.",
      en: "Reserved strictly for active official partner tiers and verified certifications held by Vinslab Teknologi Indonesia.",
    },
  },
];
