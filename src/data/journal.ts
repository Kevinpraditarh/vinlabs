import type { JournalArticle } from "@/types/content";

/**
 * "Behind the Build — Engineering Journal"
 * Technical engineering essays reflecting Vinlabs' architectural principles.
 * Fully editable or replaceable via a headless CMS / MDX pipeline.
 */
export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: "designing-resilient-enterprise-integrations",
    code: "ENG-01",
    category: { id: "Arsitektur Teknis", en: "Technical Architecture" },
    title: {
      id: "Merancang Integrasi Sistem Enterprise yang Tidak Rapuh Saat Trafik atau Jaringan Terganggu",
      en: "Designing Resilient Enterprise Integrations That Survive Partial Outages",
    },
    subtitle: {
      id: "Mengapa integrasi sinkron antar-aplikasi sering menjadi sumber insiden operasional, dan bagaimana pola idempotency, antrean asinkron, serta audit trail mencegah kehilangan data.",
      en: "Why synchronous point-to-point integrations quietly become operational liabilities—and how idempotency, async queues, and structured audit trails prevent silent data drift.",
    },
    readingTimeMinutes: 6,
    publishedLabel: { id: "Catatan Rekayasa // Arsitektur", en: "Engineering Note // Architecture" },
    authorRole: { id: "Vinlabs Engineering Practice", en: "Vinlabs Engineering Practice" },
    tags: ["Integration", "Event-Driven", "Reliability", "API Design"],
    sections: [
      {
        heading: {
          id: "Masalah Klasik pada Integrasi Sinkron Langsung",
          en: "The Hidden Fragility of Direct Synchronous Integrations",
        },
        paragraphs: [
          {
            id: "Ketika sebuah organisasi mulai menghubungkan portal web, ERP, sistem keuangan, dan layanan pengiriman, pendekatan tercepat biasanya adalah pemanggilan HTTP sinkron secara langsung dari satu sistem ke sistem lain. Pada fase awal, pola ini tampak sederhana.",
            en: "When organizations first connect web portals, ERP platforms, finance tools, and logistics services, direct synchronous HTTP calls appear to be the quickest path. Early on, that simplicity feels productive.",
          },
          {
            id: "Namun begitu volume transaksi bertambah atau salah satu API pihak ketiga mengalami latensi tinggi, kegagalan parsial mulai terjadi: transaksi tercatat di sistem A, gagal di sistem B, lalu tim operasional harus melakukan rekonsiliasi manual di akhir pekan.",
            en: "As transaction volume grows or a downstream API experiences transient latency, partial failures emerge: an order commits in System A, times out in System B, and operations teams inherit hours of manual reconciliation.",
          },
        ],
      },
      {
        heading: {
          id: "Tiga Pilar Integrasi Andal di Vinlabs",
          en: "Three Pillars of Resilient Integration Engineering",
        },
        paragraphs: [
          {
            id: "Pertama, kontrak data eksplisit dan terversi. Setiap payload masuk divalidasi pada batas gerbang (boundary validation) sebelum menyentuh logika bisnis inti. Perubahan skema tidak boleh merusak konsumen lama secara diam-diam.",
            en: "First, explicit versioned contracts. Incoming payloads are strictly validated at the boundary before reaching core domain logic so schema changes never silently break consumers.",
          },
          {
            id: "Kedua, idempotency dan pemrosesan berbasis antrean. Setiap event membawa kunci idempotency unik sehingga percobaan ulang otomatis (retry with exponential backoff) tidak pernah menghasilkan duplikasi faktur atau pemotongan stok ganda.",
            en: "Second, idempotency paired with asynchronous queues. Every outbound command carries a deterministic idempotency key so automated retries with exponential backoff never create duplicate invoices or double stock deductions.",
          },
          {
            id: "Ketiga, observabilitas yang dapat ditindaklanjuti. Dead-letter queue disertai dashboard status sinkronisasi memungkinkan tim teknis melihat penyebab kegagalan dan memutar ulang (replay) event secara terkendali.",
            en: "Third, actionable observability. Dead-letter queues paired with clear correlation IDs allow engineers to diagnose root causes and safely replay failed events without guesswork.",
          },
        ],
        callout: {
          label: { id: "PRINSIP KEPUTUSAN ARSITEKTUR", en: "ARCHITECTURAL DECISION PRINCIPLE" },
          content: {
            id: "Perlakukan setiap panggilan jaringan eksternal seolah-olah suatu saat pasti mengalami timeout. Desain pemulihannya sejak hari pertama, bukan setelah insiden produksi.",
            en: "Treat every external network call as guaranteed to time out eventually. Engineer recovery and replayability on day one, not after the first production incident.",
          },
        },
      },
    ],
    keyTakeaways: [
      {
        id: "Pisahkan transaksi inti dari efek samping integrasi eksternal melalui antrean pesan.",
        en: "Decouple core user transactions from slow external integrations via message queues.",
      },
      {
        id: "Wajibkan idempotency key pada setiap endpoint mutasi lintas-sistem.",
        en: "Enforce idempotency keys on every cross-system state mutation.",
      },
      {
        id: "Sediakan jejak korelasi (correlation ID) agar tim bisnis dan teknis melihat status yang sama.",
        en: "Propagate correlation IDs so business and engineering teams share one source of truth.",
      },
    ],
  },
  {
    slug: "security-and-performance-by-default-in-web-platforms",
    code: "ENG-02",
    category: { id: "Performa & Keamanan", en: "Performance & Security" },
    title: {
      id: "Menjaga Kecepatan dan Keamanan Aplikasi Web Modern Tanpa Mengorbankan Pengalaman Pengguna",
      en: "Balancing Web Performance and Security Hardening Without Friction",
    },
    subtitle: {
      id: "Pelajaran rekayasa seputar anggaran JavaScript, validasi sisi server, proteksi formulir, dan arsitektur rendering yang tetap cepat di perangkat mobile.",
      en: "Engineering lessons on JavaScript budgets, server-side validation, spam resilience, and rendering architectures that stay fast on mobile networks.",
    },
    readingTimeMinutes: 5,
    publishedLabel: { id: "Catatan Rekayasa // Web Platform", en: "Engineering Note // Web Platform" },
    authorRole: { id: "Vinlabs Engineering Practice", en: "Vinlabs Engineering Practice" },
    tags: ["Core Web Vitals", "Security", "Next.js", "Accessibility"],
    sections: [
      {
        heading: {
          id: "Performa Adalah Bagian dari Kredibilitas Produk",
          en: "Performance Is Part of Product Credibility",
        },
        paragraphs: [
          {
            id: "Banyak antarmuka web modern kehilangan kecepatan bukan karena kompleksitas bisnis, melainkan karena beban skrip klien yang tidak perlu, aset tidak terkompresi, dan animasi yang memblokir thread utama.",
            en: "Many modern web platforms lose responsiveness not from business complexity, but from unbudgeted client JavaScript, unoptimized assets, and layout-thrashing animations.",
          },
          {
            id: "Pendekatan kami mengutamakan rendering sisi server untuk konten statis maupun editorial, memuat modul berat secara dinamis hanya ketika benar-benar diminta (misalnya generator ekspor PDF), serta menghormati preferensi prefers-reduced-motion.",
            en: "Our approach prioritizes server rendering for structural and editorial content, lazy-loads specialized utilities (such as PDF generation) strictly on demand, and respects prefers-reduced-motion natively.",
          },
        ],
      },
      {
        heading: {
          id: "Validasi Sisi Server dan Prinsip Zero-Trust pada Input",
          en: "Server-Side Validation and Zero-Trust Input Handling",
        },
        paragraphs: [
          {
            id: "Validasi di sisi browser membantu pengalaman pengguna, tetapi bukan kontrol keamanan. Setiap endpoint API wajib memvalidasi tipe, panjang, dan format payload secara independen di sisi server.",
            en: "Client-side validation improves usability, never security. Every API boundary must independently verify schema types, length bounds, rate limits, and honeypot signals on the server.",
          },
          {
            id: "Kunci API, kredensial email, dan token webhook selalu dijaga eksklusif di environment sisi server—tidak pernah terekspos ke bundle klien.",
            en: "API keys, mail credentials, and webhook secrets remain strictly server-side—never bundled or exposed to browser environments.",
          },
        ],
        callout: {
          label: { id: "CHECKLIST PRODUKSI", en: "PRODUCTION CHECKLIST" },
          content: {
            id: "Jangan pernah menyamarkan kegagalan integrasi backend sebagai pesan sukses di UI. Sistem yang jujur memudahkan pemecahan masalah dan melindungi kepercayaan pengguna.",
            en: "Never mask backend delivery failures as fake success states in the UI. Honest error handling preserves user trust and accelerates diagnostics.",
          },
        },
      },
    ],
    keyTakeaways: [
      {
        id: "Tetapkan anggaran bundle klien dan tunda pemuatan library utilitas berat hingga saat dibutuhkan.",
        en: "Enforce client bundle discipline and dynamically import heavy utilities only on interaction.",
      },
      {
        id: "Selalu duplikasi validasi formulir pada sisi server lengkap dengan pembatasan laju permintaan.",
        en: "Always enforce server-side schema validation alongside rate limiting and anti-spam checks.",
      },
      {
        id: "Rancang aksesibilitas keyboard dan kontras warna sebagai persyaratan fungsional, bukan tambahan akhir.",
        en: "Treat keyboard navigation and WCAG contrast as baseline engineering requirements, not afterthoughts.",
      },
    ],
  },
  {
    slug: "pragmatic-ai-adoption-for-enterprise-workflows",
    code: "ENG-03",
    category: { id: "AI & Otomatisasi", en: "AI & Automation" },
    title: {
      id: "Penerapan AI yang Pragmatis di Lingkungan Bisnis: Membedakan Nilai Nyata dari Sekadar Demo",
      en: "Pragmatic AI Adoption in Enterprise Workflows: Separating Real Utility from Demo Theater",
    },
    subtitle: {
      id: "Kerangka keputusan teknis untuk menentukan kapan organisasi memerlukan aturan deterministik, kapan memerlukan model AI, dan bagaimana merancang evaluasi serta kontrol risikonya.",
      en: "A technical decision framework for choosing between deterministic rules and AI models—and designing evaluation, privacy boundaries, and human oversight.",
    },
    readingTimeMinutes: 7,
    publishedLabel: { id: "Catatan Rekayasa // AI Systems", en: "Engineering Note // AI Systems" },
    authorRole: { id: "Vinlabs Engineering Practice", en: "Vinlabs Engineering Practice" },
    tags: ["Applied AI", "Workflow Automation", "Governance", "Product Strategy"],
    sections: [
      {
        heading: {
          id: "Tidak Semua Masalah Membutuhkan Model Bahasa Besar",
          en: "Not Every Operational Problem Needs a Large Language Model",
        },
        paragraphs: [
          {
            id: "Kesalahan umum dalam proyek otomatisasi modern adalah menggunakan model AI probabilistik untuk logika yang sebenarnya deterministik—seperti perhitungan harga, validasi aturan persetujuan, atau pemetaan rekomendasi berbasis matriks.",
            en: "A common architectural mistake is applying probabilistic AI models to strictly deterministic business rules—such as pricing math, approval routing, or structured recommendation matrices.",
          },
          {
            id: "Di Vinlabs, kami memisahkan tanggung jawab secara jelas: aturan deterministik ditangani oleh kode yang dapat diuji 100% secara konsisten, sementara AI diterapkan pada area dengan data tidak terstruktur seperti ekstraksi dokumen, klasifikasi permintaan, dan pencarian pengetahuan.",
            en: "At Vinlabs, we draw a clear boundary: deterministic rules belong in unit-tested application code, while AI adds genuine leverage on unstructured inputs such as document extraction, triage, and grounded knowledge search.",
          },
        ],
      },
      {
        heading: {
          id: "Guardrail, Privasi Data, dan Pengukuran Berkelanjutan",
          en: "Guardrails, Data Privacy, and Continuous Evaluation",
        },
        paragraphs: [
          {
            id: "Sebelum mengintegrasikan fitur AI ke alur kerja produksi, tim perlu menyepakati set data uji (evaluation suite), format keluaran terstruktur, batas privasi data sensitif, serta titik tinjauan manusia untuk keputusan berdampak tinggi.",
            en: "Before promoting any AI workflow to production, teams need representative evaluation sets, structured output schemas, clear data-privacy boundaries, and human approval checkpoints for high-impact actions.",
          },
        ],
        callout: {
          label: { id: "STANDAR TRANSPARANSI", en: "TRANSPARENCY STANDARD" },
          content: {
            id: "Sistem berbasis aturan harus disebut berbasis aturan; sistem berbasis AI harus transparan mengenai sumber rujukan dan batas akurasinya.",
            en: "Rule-based tools should be presented transparently as rule-based; AI-assisted workflows should clearly disclose sources and confidence boundaries.",
          },
        },
      },
    ],
    keyTakeaways: [
      {
        id: "Gunakan logika deterministik terlebih dahulu; tambahkan AI hanya saat memberi keunggulan nyata pada data tidak terstruktur.",
        en: "Start with deterministic logic; introduce AI specifically where unstructured inputs justify it.",
      },
      {
        id: "Rancang skema keluaran terstruktur dan uji evaluasi sebelum peluncuran produksi.",
        en: "Enforce structured output schemas and benchmark evaluations prior to production launch.",
      },
      {
        id: "Jaga privasi dokumen organisasi melalui isolasi izin akses di tingkat pencarian.",
        en: "Protect organizational confidentiality with permission-aware retrieval controls.",
      },
    ],
  },
];

export function getJournalArticleBySlug(slug: string): JournalArticle | undefined {
  return JOURNAL_ARTICLES.find((article) => article.slug === slug);
}
