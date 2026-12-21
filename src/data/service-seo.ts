import type { LocalizedText } from "@/types/content";

export interface ServiceSeoProfile {
  seoTitleId: string;
  seoDescriptionId: string;
  keywords: string[];
  headlineId: string;
  headlineEn: string;
  useCases: LocalizedText[];
  deliverables: LocalizedText[];
  techStack: string[];
  faqs: {
    question: LocalizedText;
    answer: LocalizedText;
  }[];
}

export const SERVICE_SEO_PROFILES: Record<string, ServiceSeoProfile> = {
  "custom-software-development": {
    seoTitleId: "Jasa Custom Software Surabaya & Indonesia — Pengembangan Aplikasi Bisnis",
    seoDescriptionId:
      "Jasa pembuatan custom software di Surabaya dan seluruh Indonesia oleh Vinslab Teknologi Indonesia. Sistem dirancang presisi mengikuti alur kerja perusahaan, aman, modular, dan siap berkembang.",
    keywords: [
      "jasa custom software surabaya",
      "software house surabaya",
      "jasa pembuatan software perusahaan",
      "pengembangan perangkat lunak custom indonesia",
      "modernisasi aplikasi legacy",
    ],
    headlineId: "Jasa Custom Software yang Dirancang Presisi Mengikuti Alur Bisnis Anda.",
    headlineEn: "Precision Custom Software Engineered Around Your Exact Business Logic.",
    useCases: [
      {
        id: "Sistem operasional inti perusahaan (penjualan, inventaris, operasional cabang, dan pelaporan manajemen)",
        en: "Core operational platforms covering multi-branch workflows, inventory, billing, and executive reporting",
      },
      {
        id: "Penggantian spreadsheet manual atau software lama (legacy) menjadi aplikasi modern terpusat",
        en: "Replacing fragmented spreadsheets or rigid legacy tools with unified, maintainable web platforms",
      },
      {
        id: "Platform internal multi-peran dengan approval berjenjang, audit trail, dan hak akses ketat (RBAC)",
        en: "Multi-role internal platforms with tiered approvals, audit logs, and granular RBAC",
      },
    ],
    deliverables: [
      { id: "Dokumen arsitektur sistem & ERD database relasional", en: "System architecture blueprint & relational database ERD" },
      { id: "Source code terstruktur dengan standar TypeScript / Laravel / Golang", en: "Clean, modular codebase in TypeScript, Laravel, or Golang" },
      { id: "Dokumentasi API, panduan pengguna, dan sesi training tim internal", en: "API documentation, user manuals, and team onboarding sessions" },
      { id: "Quality Assurance (QA), deployment produksi, dan masa garansi pasca-rilis", en: "Full QA validation, production deployment, and post-launch warranty" },
    ],
    techStack: ["TypeScript", "Next.js", "Laravel", "Golang", "PostgreSQL", "MySQL", "REST API", "Docker"],
    faqs: [
      {
        question: {
          id: "Kapan perusahaan sebaiknya memilih custom software dibanding software siap pakai (SaaS)?",
          en: "When should a business choose custom software over off-the-shelf SaaS?",
        },
        answer: {
          id: "Custom software ideal saat alur bisnis Anda unik, membutuhkan integrasi mendalam dengan sistem internal/eksternal, atau ketika biaya langganan per pengguna pada SaaS membengkak seiring pertumbuhan tim.",
          en: "Custom software is ideal when your workflows are unique, require deep integrations with existing systems, or when per-seat SaaS licensing costs grow faster than operational value.",
        },
      },
      {
        question: {
          id: "Apakah Vinslab melayani pembuatan custom software untuk perusahaan di luar Surabaya?",
          en: "Does Vinslab build custom software for organizations outside Surabaya?",
        },
        answer: {
          id: "Ya. Meski berbasis di Surabaya, kami melayani klien perusahaan dan institusi di seluruh Indonesia termasuk Jakarta, Jawa Tengah, dan jaringan multi-cabang nasional.",
          en: "Yes. Based in Surabaya, we engineer and deliver systems for enterprises and institutions nationwide across Indonesia.",
        },
      },
    ],
  },
  "web-application-development": {
    seoTitleId: "Jasa Pembuatan Website & Aplikasi Web Surabaya — Next.js, React & Laravel",
    seoDescriptionId:
      "Jasa pembuatan website perusahaan, portal pelanggan, SaaS, dan aplikasi web internal berkinerja tinggi di Surabaya & Indonesia. SEO-ready, responsif, aman, dan cepat.",
    keywords: [
      "jasa pembuatan website perusahaan surabaya",
      "jasa pembuatan aplikasi web indonesia",
      "jasa web nextjs react laravel",
      "pembuatan portal pelanggan dan saas",
      "software house web surabaya",
    ],
    headlineId: "Aplikasi Web Modern yang Cepat, Aman, dan Siap Mendukung Pertumbuhan Skala Besar.",
    headlineEn: "High-Performance Web Applications Built for Speed, Security, and Scale.",
    useCases: [
      {
        id: "Website korporat & company profile premium lengkap dengan CMS mandiri dan optimasi SEO teknis",
        en: "Premium corporate websites with integrated CMS, bilingual support, and technical SEO",
      },
      {
        id: "Portal pelanggan, portal distributor B2B, dan sistem pemesanan online terintegrasi",
        en: "Customer portals, B2B distributor platforms, and integrated online ordering workflows",
      },
      {
        id: "Dashboard analitik real-time & aplikasi operasional berbasis browser dengan RBAC",
        en: "Real-time operational dashboards and browser-based management tools with RBAC",
      },
    ],
    deliverables: [
      { id: "Antarmuka responsif optimal di desktop, tablet, dan smartphone", en: "Responsive UI engineered for desktop, tablet, and mobile" },
      { id: "Optimasi Core Web Vitals, caching, dan struktur SEO ramah Google", en: "Core Web Vitals optimization, caching strategy, and search-ready SEO" },
      { id: "Panel Admin CMS atau dashboard pengelolaan data sesuai kebutuhan", en: "Tailored Admin CMS or operational data dashboard" },
      { id: "Pengamanan server-side, HTTPS, validasi input, dan proteksi autentikasi", en: "Server-side validation, HTTPS hardening, and secure session auth" },
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Laravel", "Node.js", "PostgreSQL", "Vercel"],
    faqs: [
      {
        question: {
          id: "Berapa lama waktu pengerjaan website perusahaan atau aplikasi web custom?",
          en: "How long does it take to build a corporate website or custom web application?",
        },
        answer: {
          id: "Website perusahaan dengan CMS umumnya selesai dalam 3–6 minggu, sedangkan aplikasi web operasional atau portal bisnis kompleks berkisar 6–14 minggu. Anda bisa menyimulasikan estimasi waktu dan biaya di halaman /estimator.",
          en: "Corporate sites with CMS typically launch in 3–6 weeks, while operational web applications take 6–14 weeks depending on modules. You can simulate timelines via our /estimator tool.",
        },
      },
      {
        question: {
          id: "Apakah website yang dibuat sudah mendukung SEO Google dan mudah dikelola sendiri?",
          en: "Are web applications built with Google SEO and self-managed content?",
        },
        answer: {
          id: "Ya. Setiap website dibangun dengan struktur semantic HTML, metadata dinamis, sitemap otomatis, kecepatan muat optimal, serta panel admin agar tim Anda bisa memperbarui konten tanpa coding.",
          en: "Yes. Every web build ships with semantic HTML, structured metadata, automated sitemaps, fast load performance, and an admin panel for non-technical updates.",
        },
      },
    ],
  },
  "mobile-application-development": {
    seoTitleId: "Jasa Pembuatan Aplikasi Android & iOS Surabaya (Flutter) — Siap Play Store & App Store",
    seoDescriptionId:
      "Jasa pembuatan aplikasi mobile Android & iOS berbasis Flutter di Surabaya & Indonesia. Berpengalaman merilis aplikasi pasien rumah sakit, presensi HRIS, mini ERP, dan e-Office di Play Store & App Store.",
    keywords: [
      "jasa pembuatan aplikasi android ios surabaya",
      "jasa pembuatan aplikasi mobile indonesia",
      "jasa aplikasi flutter surabaya",
      "biaya pembuatan aplikasi mobile",
      "aplikasi mobile play store app store",
    ],
    headlineId: "Aplikasi Mobile Android & iOS yang Andal — Teruji Rilis di Play Store & App Store.",
    headlineEn: "Production Android & iOS Apps Proven on Google Play & the Apple App Store.",
    useCases: [
      {
        id: "Aplikasi layanan pasien rumah sakit & pendaftaran online (seperti Bersamamu RS Mata Undaan)",
        en: "Hospital patient engagement and online registration mobile apps (e.g., Bersamamu)",
      },
      {
        id: "Aplikasi presensi GPS, cuti, slip gaji, dan HRIS mobile karyawan (seperti E-SdmMU)",
        en: "Employee attendance, geofenced check-in, leave, and mobile HRIS apps (e.g., E-SdmMU)",
      },
      {
        id: "Aplikasi operasional lapangan, sales tracking, Mini ERP mobile, dan persuratan dinas (e-Office)",
        en: "Field operations, mobile Mini ERP, sales force tracking, and digital correspondence apps",
      },
    ],
    deliverables: [
      { id: "Aplikasi lintas platform Android & iOS dari satu basis kode Flutter yang rapi", en: "Cross-platform Android & iOS app from a unified Flutter codebase" },
      { id: "Integrasi REST API, autentikasi aman, notifikasi push, kamera & GPS", en: "Secure REST API integration, push notifications, camera, and geolocation" },
      { id: "Pendampingan review & publikasi resmi ke Google Play Store dan Apple App Store", en: "End-to-end submission support for Google Play Store and Apple App Store" },
      { id: "Backend API & panel admin pengelolaan pengguna", en: "Backend API and administrative management dashboard" },
    ],
    techStack: ["Flutter", "Dart", "Laravel API", "Golang", "Firebase FCM", "PostgreSQL", "MySQL", "REST API"],
    faqs: [
      {
        question: {
          id: "Apakah pembuatan aplikasi di Vinslab langsung mencakup Android dan iOS sekaligus?",
          en: "Does Vinslab deliver both Android and iOS apps together?",
        },
        answer: {
          id: "Ya. Dengan arsitektur Flutter, kami dapat membangun aplikasi untuk Android dan iOS secara efisien dari satu basis kode sehingga menghemat biaya dan waktu tanpa mengorbankan performa.",
          en: "Yes. Using Flutter, we engineer Android and iOS apps from a shared codebase, cutting time-to-market and maintenance overhead while preserving smooth native-grade performance.",
        },
      },
      {
        question: {
          id: "Apakah Vinslab membantu sampai aplikasi berhasil tayang di Play Store dan App Store?",
          en: "Do you handle Google Play Store and Apple App Store publication?",
        },
        answer: {
          id: "Ya, kami mendampingi proses build produksi, konfigurasi signing, pemenuhan kebijakan privasi store, hingga lolos review Google Play Console dan Apple App Store Connect.",
          en: "Yes—we manage release signing, store compliance checks, privacy disclosures, and submission through Google Play Console and Apple App Store Connect.",
        },
      },
    ],
  },
  "enterprise-systems-integration": {
    seoTitleId: "Jasa Pembuatan SIM RS, HRIS, Mini ERP & Integrasi API (BPJS / SatuSehat) — Surabaya & Indonesia",
    seoDescriptionId:
      "Spesialis pengembangan dan integrasi sistem enterprise: SIM RS rumah sakit (BPJS & SatuSehat), sistem HRIS & payroll, Mini ERP operasional, e-Office, dan API middleware oleh Vinslab Teknologi Indonesia.",
    keywords: [
      "jasa pembuatan simrs rumah sakit",
      "integrasi simrs bpjs dan satusehat",
      "jasa pembuatan sistem hris perusahaan",
      "jasa pembuatan mini erp indonesia",
      "integrasi api enterprise surabaya",
    ],
    headlineId: "Sistem Enterprise Terintegrasi: SIM RS, HRIS, Mini ERP & Middleware API Skala Institusi.",
    headlineEn: "Unified Enterprise Systems: Hospital SIM RS, HRIS, Mini ERP & Resilient API Bridges.",
    useCases: [
      {
        id: "Sistem Informasi Manajemen Rumah Sakit (SIM RS): pendaftaran, rekam medis, billing, dan bridging BPJS / SatuSehat",
        en: "Hospital Management Information Systems (SIM RS): registration, EMR, billing, and healthcare API bridging",
      },
      {
        id: "Sistem HRIS & Payroll terpadu: data pegawai, shift, presensi, cuti, e-Kinerja, dan slip gaji",
        en: "Integrated HRIS & Payroll: employee master data, shifts, attendance, leave, KPI, and payslips",
      },
      {
        id: "Mini ERP & Manajemen Operasional: stok gudang, purchasing, penjualan, keuangan, dan integrasi payment gateway",
        en: "Operational Mini ERP: warehouse inventory, procurement, sales workflows, finance, and payment integrations",
      },
    ],
    deliverables: [
      { id: "Pemetaan proses bisnis lintas divisi & arsitektur integrasi API", en: "Cross-department workflow mapping & API integration architecture" },
      { id: "Sistem modular siap multi-cabang dengan kontrol akses peran (RBAC)", en: "Multi-branch modular system with granular RBAC security" },
      { id: "Audit log transaksi, retry mechanism, dan sinkronisasi data real-time", en: "Transaction audit trails, resilient retries, and real-time sync" },
      { id: "Migrasi data bertahap, UAT bersama user, dan pendampingan go-live", en: "Phased data migration, User Acceptance Testing (UAT), and go-live support" },
    ],
    techStack: ["Laravel", "Golang", "Next.js", "Flutter", "PostgreSQL", "MySQL", "BPJS API", "SatuSehat FHIR"],
    faqs: [
      {
        question: {
          id: "Apakah SIM RS atau sistem lama kami bisa diintegrasikan dengan BPJS, SatuSehat, atau aplikasi mobile?",
          en: "Can our existing SIM RS or ERP be integrated with BPJS, SatuSehat, or mobile apps?",
        },
        answer: {
          id: "Bisa. Kami merancang lapisan API Gateway / middleware yang aman untuk menghubungkan sistem eksisting Anda dengan layanan eksternal (BPJS VClaim/Antrean, SatuSehat, payment gateway, maupun aplikasi mobile baru) tanpa harus merombak seluruh database lama.",
          en: "Yes. We build secure API gateway and middleware layers to connect your existing systems with external healthcare, payment, or mobile endpoints without disrupting legacy databases.",
        },
      },
      {
        question: {
          id: "Apakah Vinslab bisa membangun Mini ERP custom untuk perusahaan distributor atau manufaktur?",
          en: "Can Vinslab build a custom Mini ERP for distribution or manufacturing businesses?",
        },
        answer: {
          id: "Ya. Kami berpengalaman merancang Mini ERP berbasis web dan mobile untuk pengelolaan stok, order, proyek lapangan, hingga laporan keuangan yang jauh lebih ringan dan sesuai proses nyata perusahaan dibanding ERP generik yang kaku.",
          en: "Yes. We engineer web and mobile Mini ERP suites tailored to inventory, order fulfillment, field operations, and financial visibility—without the bloat of rigid monolithic ERPs.",
        },
      },
    ],
  },
  "ai-business-process-automation": {
    seoTitleId: "Jasa Otomasi Bisnis & Integrasi AI (LLM / Gemini) untuk Perusahaan Indonesia",
    seoDescriptionId:
      "Implementasi kecerdasan buatan (AI) terapan dan otomasi alur kerja bisnis oleh Vinslab Teknologi Indonesia: ekstraksi dokumen otomatis, asisten pengetahuan internal (RAG), dan workflow automation.",
    keywords: [
      "jasa otomasi bisnis ai indonesia",
      "jasa integrasi ai perusahaan surabaya",
      "pengembangan chatbot ai dan rag perusahaan",
      "otomatisasi dokumen dan workflow bisnis",
    ],
    headlineId: "Otomasi Proses Bisnis & AI Terapan yang Terukur, Aman, dan Berdampak Langsung.",
    headlineEn: "Pragmatic Applied AI & Business Process Automation Built with Guardrails.",
    useCases: [
      {
        id: "Asisten pengetahuan internal (RAG) untuk pencarian cepat SOP, kontrak, dan dokumen perusahaan",
        en: "Governed internal knowledge assistants (RAG) for instant search across SOPs, contracts, and manuals",
      },
      {
        id: "Otomatisasi pembacaan & ekstraksi data dokumen (invoice, form, laporan operasional) ke database",
        en: "Automated document parsing and structured data extraction into ERP/CRM databases",
      },
      {
        id: "Integrasi AI generatif (Gemini / OpenAI) ke dalam CMS, customer support, atau alur kerja operasional",
        en: "Integrating generative AI models into internal CMS, drafting workflows, and operational triage",
      },
    ],
    deliverables: [
      { id: "Identifikasi use-case AI dengan ROI jelas & arsitektur privasi data", en: "High-ROI AI use-case scoping & data privacy architecture" },
      { id: "Integrasi API LLM dengan guardrail, validasi output, dan fallback sistem", en: "LLM integration with strict guardrails, schema validation, and fallbacks" },
      { id: "Dashboard pemantauan penggunaan, akurasi, dan kontrol biaya token", en: "Usage tracking, evaluation controls, and token-cost governance" },
    ],
    techStack: ["Gemini API", "OpenAI API", "TypeScript", "Python", "Next.js", "PostgreSQL pgvector", "Webhooks"],
    faqs: [
      {
        question: {
          id: "Apakah data rahasia perusahaan aman saat diintegrasikan dengan AI?",
          en: "Is confidential company data safe when integrating AI?",
        },
        answer: {
          id: "Keamanan data adalah prioritas utama. Kami menerapkan isolasi akses berbasis peran, sanitasi data sensitif, serta penggunaan API enterprise yang tidak melatih ulang model publik dengan data internal Anda.",
          en: "Data privacy is foundational. We enforce role-based access boundaries, sensitive-field filtering, and enterprise API configurations that keep your proprietary data isolated.",
        },
      },
    ],
  },
  "cloud-solutions-infrastructure": {
    seoTitleId: "Jasa Cloud Infrastructure, DevOps & Keamanan Server Aplikasi — Surabaya & Indonesia",
    seoDescriptionId:
      "Layanan arsitektur cloud, optimasi server & database PostgreSQL/MySQL, CI/CD otomatis, backup, dan security hardening oleh Vinslab Teknologi Indonesia.",
    keywords: [
      "jasa cloud infrastructure indonesia",
      "jasa devops dan deployment server surabaya",
      "optimasi performa database dan server",
      "keamanan server dan backup aplikasi",
    ],
    headlineId: "Infrastruktur Cloud Tangguh dengan Otomasi Deployment, Monitoring, dan Keamanan Berlapis.",
    headlineEn: "Resilient Cloud Infrastructure Engineered for Uptime, Speed, and Cost Control.",
    useCases: [
      {
        id: "Migrasi aplikasi dari hosting tradisional ke arsitektur cloud modern & CI/CD otomatis",
        en: "Migrating legacy deployments into modern containerized cloud pipelines with zero-downtime CI/CD",
      },
      {
        id: "Optimasi kecepatan respon website, caching edge/ISR, dan tuning query database skala besar",
        en: "Latency optimization, edge/ISR caching, and relational database query tuning",
      },
      {
        id: "Penerapan strategi backup otomatis, SSL, firewall, dan disaster recovery plan",
        en: "Automated backups, firewall rules, secrets management, and disaster recovery readiness",
      },
    ],
    deliverables: [
      { id: "Diagram arsitektur cloud & optimasi biaya infrastruktur", en: "Cloud topology blueprint & infrastructure cost optimization" },
      { id: "Pipeline CI/CD otomatis (staging & production)", en: "Automated staging & production CI/CD pipelines" },
      { id: "Konfigurasi monitoring uptime, error logging, dan backup terjadwal", en: "Uptime monitoring, structured logging, and scheduled backups" },
    ],
    techStack: ["Vercel", "Docker", "Linux VPS", "Supabase", "PostgreSQL", "Cloudflare", "GitHub Actions", "Nginx"],
    faqs: [
      {
        question: {
          id: "Apakah Vinslab bisa membantu mengoptimalkan aplikasi web/server kami yang sering lambat atau down?",
          en: "Can Vinslab diagnose and optimize an existing slow or unstable web server?",
        },
        answer: {
          id: "Ya. Kami melakukan audit performa end-to-end mulai dari query database, strategi caching, konfigurasi server, hingga bottleneck frontend agar waktu muat jauh lebih cepat dan stabil.",
          en: "Yes. We run end-to-end audits across database queries, caching layers, server sizing, and frontend bundles to eliminate bottlenecks and stabilize uptime.",
        },
      },
    ],
  },
  "ui-ux-digital-product-design": {
    seoTitleId: "Jasa Desain UI/UX & Digital Product Design Surabaya — Design System & Prototipe",
    seoDescriptionId:
      "Jasa desain UI/UX aplikasi web, mobile, dan sistem enterprise oleh Vinslab Teknologi Indonesia. Antarmuka modern, intuitif, aksesibel, dan siap diimplementasikan ke kode.",
    keywords: [
      "jasa desain ui ux aplikasi surabaya",
      "jasa ui ux design indonesia",
      "pembuatan design system dan prototipe figma",
      "redesign aplikasi web dan mobile",
    ],
    headlineId: "Desain Produk Digital & UI/UX yang Mengubah Alur Kompleks Menjadi Pengalaman Intuitif.",
    headlineEn: "Editorial UI/UX & Scalable Design Systems Built Directly for Engineering Handoff.",
    useCases: [
      {
        id: "Perancangan prototipe interaktif sebelum tahap coding agar seluruh stakeholder sepakat sejak awal",
        en: "Interactive prototypes to validate product flows with stakeholders before writing code",
      },
      {
        id: "Redesign tampilan aplikasi enterprise/portal lama agar lebih modern, cepat dipahami, dan minim error input",
        en: "Modernizing complex enterprise portals to boost user adoption and reduce training friction",
      },
      {
        id: "Pembuatan Design System terstandar (komponen, tipografi, warna, dark/light mode) untuk konsistensi produk",
        en: "Unified design systems (tokens, components, dark/light themes) for multi-module consistency",
      },
    ],
    deliverables: [
      { id: "User flow, arsitektur informasi, dan wireframe terstruktur", en: "User flows, information architecture, and structured wireframes" },
      { id: "Desain UI High-Fidelity & prototipe interaktif siap uji", en: "High-fidelity UI designs & clickable interactive prototypes" },
      { id: "Design System & spesifikasi komponen siap diimplementasikan developer", en: "Engineering-ready design system & component specifications" },
    ],
    techStack: ["Figma", "Design Systems", "WCAG 2.2 AA", "Responsive Prototyping", "Tailwind Tokens"],
    faqs: [
      {
        question: {
          id: "Bisakah saya memesan desain UI/UX dan prototipe dulu sebelum membangun aplikasinya?",
          en: "Can we engage Vinslab for UI/UX design and prototyping first before development?",
        },
        answer: {
          id: "Sangat bisa. Memulai dari fase desain & prototipe interaktif justru membantu memvalidasi kebutuhan pengguna serta meminimalkan revisi mahal di tahap pengembangan kode.",
          en: "Absolutely. Starting with interactive UI/UX prototyping validates workflows early and eliminates costly rework during software engineering.",
        },
      },
    ],
  },
  "it-consulting-digital-transformation": {
    seoTitleId: "Konsultan IT Surabaya & Pendampingan Transformasi Digital Perusahaan",
    seoDescriptionId:
      "Layanan konsultasi IT, audit arsitektur sistem, penyusunan roadmap digital, dan evaluasi teknologi di Surabaya & Indonesia oleh Vinslab Teknologi Indonesia.",
    keywords: [
      "konsultan it surabaya",
      "jasa konsultasi transformasi digital indonesia",
      "audit arsitektur software perusahaan",
      "roadmap digitalisasi bisnis",
    ],
    headlineId: "Konsultasi IT & Peta Jalan Transformasi Digital yang Realistis dan Berbasis Engineering.",
    headlineEn: "Engineering-Led IT Advisory & Phased Digital Transformation Roadmaps.",
    useCases: [
      {
        id: "Audit sistem eksisting dan evaluasi keputusan build-vs-buy sebelum investasi anggaran IT besar",
        en: "Independent technical audits and build-vs-buy evaluations prior to major IT investments",
      },
      {
        id: "Penyusunan spesifikasi teknis (BRD/SRS) dan blueprint arsitektur untuk proyek strategis perusahaan",
        en: "Authoring clear technical specifications (BRD/SRS) and system blueprints for executive alignment",
      },
      {
        id: "Pendampingan transformasi digital bertahap untuk rumah sakit, distributor, hotel, maupun korporasi",
        en: "Phased digital modernization roadmaps for healthcare, hospitality, distribution, and enterprise teams",
      },
    ],
    deliverables: [
      { id: "Laporan evaluasi kesiapan digital & audit risiko teknis", en: "Digital readiness assessment & technical risk audit" },
      { id: "Dokumen blueprint arsitektur & estimasi fase implementasi", en: "System architecture blueprint & phased implementation roadmap" },
      { id: "Rekomendasi tech stack, keamanan data, dan tata kelola sistem", en: "Technology stack, security posture, and governance recommendations" },
    ],
    techStack: ["System Architecture", "Digital Maturity Audit", "API Strategy", "Security Review", "Cloud Governance"],
    faqs: [
      {
        question: {
          id: "Apakah konsultasi awal dengan tim Vinslab dikenakan biaya?",
          en: "Is the initial technical discovery conversation with Vinslab free?",
        },
        answer: {
          id: "Diskusi kebutuhan awal (discovery call singkat) gratis. Jika perusahaan memerlukan audit arsitektur menyeluruh atau penyusunan dokumen blueprint teknis resmi, kami menyusun cakupan advisory yang transparan terlebih dahulu.",
          en: "Initial discovery discussions are complimentary. For formal architecture audits or comprehensive technical blueprints, we provide a transparent advisory scope upfront.",
        },
      },
    ],
  },
};
