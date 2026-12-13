import type { AssessmentQuestion, MaturityBand } from "@/types/content";

/**
 * Digital Maturity Assessment (Indicative Self-Assessment).
 * Transparent rule-based scoring across 6 core operational & technology dimensions.
 */
export const ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  {
    id: "q1-systems",
    dimensionId: "digital-systems",
    dimensionLabel: { id: "Sistem Digital Eksisting", en: "Existing Digital Systems" },
    question: {
      id: "Bagaimana kondisi perangkat lunak utama yang menopang operasional inti organisasi Anda saat ini?",
      en: "How would you describe the core software supporting your primary business operations today?",
    },
    options: [
      {
        score: 1,
        label: { id: "Dominan manual & spreadsheet terpisah", en: "Mostly manual & scattered spreadsheets" },
        detail: { id: "Sebagian besar proses dicatat manual lewat file lokal atau chat.", en: "Key workflows rely on local files, emails, or messaging." },
      },
      {
        score: 2,
        label: { id: "Ada aplikasi dasar namun belum terpadu", en: "Basic tools in place, partially adopted" },
        detail: { id: "Beberapa departemen memakai aplikasi, namun banyak proses masih manual.", en: "Some departments use software while key gaps remain manual." },
      },
      {
        score: 3,
        label: { id: "Sistem inti digital berjalan baik", en: "Core operations run on structured software" },
        detail: { id: "Proses utama sudah digital meski beberapa modul perlu modernisasi.", en: "Primary workflows are digital, with selective modernization needed." },
      },
      {
        score: 4,
        label: { id: "Platform modern, modular & terus berevolusi", en: "Modern, modular & continuously evolving" },
        detail: { id: "Sistem terdokumentasi baik dan adaptif terhadap perubahan bisnis.", en: "Well-architected systems that adapt cleanly to new initiatives." },
      },
    ],
  },
  {
    id: "q2-automation",
    dimensionId: "process-automation",
    dimensionLabel: { id: "Otomatisasi Proses Bisnis", en: "Business Process Automation" },
    question: {
      id: "Seberapa besar porsi tugas rutin (persetujuan, notifikasi, pemrosesan dokumen, pelaporan) yang sudah terotomatisasi?",
      en: "To what extent are routine workflows (approvals, notifications, document handling, reporting) automated?",
    },
    options: [
      {
        score: 1,
        label: { id: "Hampir seluruhnya dikerjakan manual", en: "Almost entirely manual" },
        detail: { id: "Persetujuan dan rekap rutin membutuhkan tindak lanjut manusia berulang.", en: "Approvals and routine summaries depend on manual follow-ups." },
      },
      {
        score: 2,
        label: { id: "Otomatisasi parsial di beberapa titik", en: "Isolated point automations" },
        detail: { id: "Beberapa template atau makro membantu, tetapi belum terhubung end-to-end.", en: "Selected templates or scripts exist without end-to-end orchestration." },
      },
      {
        score: 3,
        label: { id: "Alur kerja utama sudah terotomatisasi", en: "Core business workflows automated" },
        detail: { id: "Persetujuan, notifikasi, dan pelaporan standar berjalan sistematis.", en: "Approvals, alerts, and standard reporting run reliably." },
      },
      {
        score: 4,
        label: { id: "Orkestrasi otomatis + dukungan AI terkendali", en: "End-to-end orchestration + governed AI" },
        detail: { id: "Alur lintas unit terotomatisasi lengkap dengan pengecualian terpantau.", en: "Cross-unit automation with exception handling and AI assistance." },
      },
    ],
  },
  {
    id: "q3-data",
    dimensionId: "data-management",
    dimensionLabel: { id: "Manajemen Data", en: "Data Management" },
    question: {
      id: "Seberapa cepat dan akurat tim manajemen memperoleh data operasional untuk pengambilan keputusan?",
      en: "How quickly and reliably can leadership access accurate operational data for decision-making?",
    },
    options: [
      {
        score: 1,
        label: { id: "Membutuhkan rekap manual berhari-hari", en: "Requires days of manual compilation" },
        detail: { id: "Data tersebar di banyak berkas dan sering ditemukan perbedaan angka.", en: "Data lives in disconnected files with frequent discrepancies." },
      },
      {
        score: 2,
        label: { id: "Tersedia berkala namun perlu validasi ulang", en: "Periodic exports needing manual cleanup" },
        detail: { id: "Laporan mingguan/bulanan tersedia setelah rekonsiliasi manual.", en: "Weekly/monthly reports require manual reconciliation." },
      },
      {
        score: 3,
        label: { id: "Tersentralisasi & konsisten per departemen", en: "Centralized & consistent across teams" },
        detail: { id: "Dashboard operasional tersedia dengan definisi data yang jelas.", en: "Operational dashboards provide consistent, timely metrics." },
      },
      {
        score: 4,
        label: { id: "Real-time, terkelola & siap analitik lanjut", en: "Real-time, governed & analytics-ready" },
        detail: { id: "Tata kelola data, audit kualitas, dan visibilitas lintas unit berjalan baik.", en: "Strong data governance, quality checks, and unified visibility." },
      },
    ],
  },
  {
    id: "q4-integration",
    dimensionId: "system-integration",
    dimensionLabel: { id: "Integrasi Sistem", en: "System Integration" },
    question: {
      id: "Bagaimana sistem internal (ERP, keuangan, operasional, layanan pelanggan) saling bertukar data saat ini?",
      en: "How do your internal platforms (ERP, finance, operations, customer tools) exchange data today?",
    },
    options: [
      {
        score: 1,
        label: { id: "Tidak terhubung — input ulang antar sistem", en: "Disconnected — manual re-entry" },
        detail: { id: "Tim mengekspor CSV atau mengetik ulang data antar aplikasi.", en: "Staff export spreadsheets or re-enter data across tools." },
      },
      {
        score: 2,
        label: { id: "Integrasi terbatas & rentan gangguan", en: "Limited, fragile point connections" },
        detail: { id: "Ada beberapa sinkronisasi, namun sering butuh perbaikan manual jika gagal.", en: "Some syncs exist, but failures require manual intervention." },
      },
      {
        score: 3,
        label: { id: "Terhubung melalui API terstandar", en: "Connected via structured APIs" },
        detail: { id: "Sistem utama bertukar data secara otomatis dengan dokumentasi baik.", en: "Primary systems exchange data cleanly via documented APIs." },
      },
      {
        score: 4,
        label: { id: "Arsitektur event-driven, terpantau & tangguh", en: "Resilient, observable event-driven hub" },
        detail: { id: "Sinkronisasi andal dengan retry otomatis, audit log, dan pemantauan penuh.", en: "Reliable pipelines with automated retries, audit logs, and alerts." },
      },
    ],
  },
  {
    id: "q5-infrastructure",
    dimensionId: "tech-infrastructure",
    dimensionLabel: { id: "Infrastruktur Teknologi", en: "Technology Infrastructure" },
    question: {
      id: "Bagaimana kesiapan infrastruktur cloud, keamanan akses, backup, dan proses deployment aplikasi Anda?",
      en: "How mature are your cloud infrastructure, access security, backup policies, and release pipelines?",
    },
    options: [
      {
        score: 1,
        label: { id: "Ad-hoc & belum terstandarisasi", en: "Ad-hoc & minimally standardized" },
        detail: { id: "Deployment manual, pemantauan terbatas, dan backup belum teruji rutin.", en: "Manual deployments, minimal monitoring, untested recovery." },
      },
      {
        score: 2,
        label: { id: "Hosting terkelola dasar dengan backup berkala", en: "Basic managed hosting & periodic backups" },
        detail: { id: "Sistem berjalan stabil, namun otomasi CI/CD dan observabilitas masih terbatas.", en: "Stable uptime, but limited CI/CD automation and observability." },
      },
      {
        score: 3,
        label: { id: "Cloud terstruktur, CI/CD & kontrol akses jelas", en: "Structured cloud, CI/CD & access controls" },
        detail: { id: "Rilis terotomatisasi, RBAC diterapkan, serta log dan metrik dipantau.", en: "Automated releases, clear access governance, active monitoring." },
      },
      {
        score: 4,
        label: { id: "Infrastructure as Code, tangguh & siap skala", en: "Infrastructure as Code, resilient & scalable" },
        detail: { id: "Keamanan berlapis, uji pemulihan rutin, dan efisiensi biaya cloud terukur.", en: "Hardened security, tested recovery drills, and disciplined scaling." },
      },
    ],
  },
  {
    id: "q6-operations",
    dimensionId: "operational-challenges",
    dimensionLabel: { id: "Kesiapan Skala & Hambatan Operasional", en: "Operational Agility & Scalability" },
    question: {
      id: "Ketika bisnis meluncurkan layanan baru atau volume transaksi meningkat, seberapa siap sistem Anda beradaptasi?",
      en: "When your business launches a new offering or experiences growth, how easily can your technology adapt?",
    },
    options: [
      {
        score: 1,
        label: { id: "Teknologi sering menjadi penghambat utama", en: "Technology frequently slows initiatives" },
        detail: { id: "Perubahan kecil membutuhkan waktu lama atau workaround manual.", en: "Minor adjustments require lengthy workarounds or heavy manual effort." },
      },
      {
        score: 2,
        label: { id: "Bisa beradaptasi namun butuh upaya besar", en: "Adaptable with significant manual effort" },
        detail: { id: "Penambahan fitur mungkin dilakukan, tetapi sering memicu risiko regresi.", en: "Changes are possible but carry friction and regression risk." },
      },
      {
        score: 3,
        label: { id: "Cukup lincah dengan roadmap teknis jelas", en: "Agile with a structured technical roadmap" },
        detail: { id: "Tim dapat merilis peningkatan fitur secara teratur dan terkendali.", en: "Teams ship enhancements predictably with manageable risk." },
      },
      {
        score: 4,
        label: { id: "Teknologi menjadi penggerak keunggulan bisnis", en: "Technology actively drives competitive advantage" },
        detail: { id: "Arsitektur modular memungkinkan eksperimen dan ekspansi yang cepat.", en: "Modular architecture enables rapid product iteration and expansion." },
      },
    ],
  },
];

export const MATURITY_BANDS: MaturityBand[] = [
  {
    id: "foundational",
    minPercent: 0,
    maxPercent: 40,
    stageLabel: { id: "Tahap 01 — Fondasi Digital (Foundational)", en: "Stage 01 — Foundational" },
    headline: {
      id: "Peluang Besar untuk Digitalisasi Proses Inti & Sentralisasi Data",
      en: "High-Impact Opportunity to Digitize Core Workflows & Centralize Data",
    },
    explanation: {
      id: "Operasional Anda masih banyak bergantung pada alur manual dan sistem yang belum saling terhubung. Fokus paling efektif bukan langsung membangun fitur kompleks, melainkan membenahi fondasi proses inti dan satu sumber data operasional yang bersih.",
      en: "Operations currently rely heavily on manual handoffs and disconnected tools. The highest-return move is not rushing into complex features, but establishing clean digital core workflows and a reliable central data foundation.",
    },
    recommendations: [
      {
        id: "Audit alur kerja paling menyita waktu dan prioritaskan 1–2 proses inti untuk didigitalisasi lebih dulu.",
        en: "Map the highest-friction manual workflows and prioritize 1–2 core processes for Phase 1 digitalization.",
      },
      {
        id: "Bangun aplikasi web operasional terpusat dengan kontrol akses peran (RBAC) menggantikan spreadsheet terpisah.",
        en: "Replace scattered spreadsheets with a centralized, role-governed web operations platform.",
      },
      {
        id: "Tetapkan standar backup, keamanan akun, dan dokumentasi data dasar sejak awal.",
        en: "Establish baseline access security, automated backups, and clean data standards from day one.",
      },
    ],
    nextSteps: [
      {
        id: "Jadwalkan sesi Discovery & Digital Roadmap bersama tim advisory Vinlabs.",
        en: "Schedule a Discovery & Digital Roadmap session with Vinlabs engineering advisors.",
      },
      {
        id: "Unduh ringkasan PDF ini untuk dibahas bersama pemangku kepentingan internal.",
        en: "Download this PDF summary to align internal stakeholders on immediate priorities.",
      },
    ],
  },
  {
    id: "developing",
    minPercent: 41,
    maxPercent: 65,
    stageLabel: { id: "Tahap 02 — Berkembang (Developing)", en: "Stage 02 — Developing" },
    headline: {
      id: "Saatnya Menghubungkan Sistem Terpisah & Mengotomatisasi Alur Rutin",
      en: "Time to Connect Siloed Systems & Automate Routine Handoffs",
    },
    explanation: {
      id: "Organisasi Anda telah memiliki komponen digital penting, tetapi efisiensi masih tertahan oleh integrasi yang belum terpadu, rekonsiliasi manual, atau keterbatasan arsitektur sistem lama.",
      en: "Your organization has adopted essential digital tools, yet efficiency is constrained by fragmented integrations, manual reconciliation, or legacy bottlenecks.",
    },
    recommendations: [
      {
        id: "Rancang lapisan integrasi API / middleware untuk menghilangkan input data ganda antar-departemen.",
        en: "Introduce a structured API/middleware integration layer to eliminate duplicate cross-department entry.",
      },
      {
        id: "Otomatisasi alur persetujuan, notifikasi, dan pelaporan operasional berbasis data real-time.",
        en: "Automate approval routing, alerts, and operational dashboards backed by live data.",
      },
      {
        id: "Terapkan pipeline CI/CD serta pemantauan dasar untuk meningkatkan stabilitas rilis.",
        en: "Adopt automated CI/CD pipelines and baseline observability to improve release reliability.",
      },
    ],
    nextSteps: [
      {
        id: "Lakukan pemetaan integrasi sistem eksisting bersama arsitek solusi Vinlabs.",
        en: "Conduct an existing-systems integration mapping review with Vinlabs solution architects.",
      },
      {
        id: "Susun rencana modernisasi bertahap agar operasional harian tetap berjalan tanpa gangguan.",
        en: "Define a phased modernization roadmap that preserves daily operational continuity.",
      },
    ],
  },
  {
    id: "established",
    minPercent: 66,
    maxPercent: 85,
    stageLabel: { id: "Tahap 03 — Terstruktur (Established)", en: "Stage 03 — Established" },
    headline: {
      id: "Fondasi Kuat — Siap untuk Skalabilitas, Pengalaman Produk & AI Terkendali",
      en: "Strong Foundation — Ready for Scale, Product Excellence & Governed AI",
    },
    explanation: {
      id: "Sistem digital, data, dan infrastruktur Anda sudah cukup matang. Langkah berikutnya adalah meningkatkan kelincahan inovasi melalui modernisasi arsitektur tertentu, peningkatan UX produk, serta otomatisasi cerdas berbasis AI yang terukur.",
      en: "Your digital platforms, data practices, and infrastructure are well-established. Your next leap lies in targeted architecture optimization, elevated product UX, and governed AI workflow acceleration.",
    },
    recommendations: [
      {
        id: "Evaluasi area dokumen tidak terstruktur atau pencarian pengetahuan internal yang dapat dipercepat dengan AI terkendali.",
        en: "Target unstructured document workflows or internal knowledge search for governed AI acceleration.",
      },
      {
        id: "Perkuat design system lintas aplikasi web/mobile untuk mempercepat peluncuran fitur baru.",
        en: "Unify web and mobile interfaces through a shared engineering design system to speed up delivery.",
      },
      {
        id: "Tingkatkan observabilitas dan efisiensi infrastruktur cloud untuk menghadapi pertumbuhan volume.",
        en: "Deepen observability and cloud cost/scale discipline ahead of future growth waves.",
      },
    ],
    nextSteps: [
      {
        id: "Diskusikan peluang AI & otomatisasi proses atau modernisasi produk bersama tim rekayasa Vinlabs.",
        en: "Explore targeted AI automation or product engineering initiatives with Vinlabs.",
      },
      {
        id: "Ekspor laporan PDF ini sebagai bahan tinjauan prioritas kuartal mendatang.",
        en: "Export this PDF report as input for your upcoming quarterly technology review.",
      },
    ],
  },
  {
    id: "advanced",
    minPercent: 86,
    maxPercent: 100,
    stageLabel: { id: "Tahap 04 — Adaptif & Maju (Advanced)", en: "Stage 04 — Advanced & Adaptive" },
    headline: {
      id: "Kematangan Digital Tinggi — Fokus pada Inovasi Produk & Ketangguhan Skala",
      en: "High Digital Maturity — Focus on Strategic Innovation & Resilient Scale",
    },
    explanation: {
      id: "Organisasi Anda menunjukkan praktik rekayasa, tata kelola data, dan infrastruktur yang sangat kuat. Kemitraan strategis berfokus pada percepatan produk baru, eksperimen AI terkendali, dan keunggulan arsitektur jangka panjang.",
      en: "Your organization demonstrates strong engineering, data governance, and infrastructure practices. Strategic collaboration now centers on accelerating new digital products, governed AI innovation, and long-term architectural edge.",
    },
    recommendations: [
      {
        id: "Eksplorasi kapabilitas produk digital baru atau ekosistem platform untuk membuka lini nilai bisnis baru.",
        en: "Co-engineer new digital products or ecosystem platforms to unlock new business capabilities.",
      },
      {
        id: "Terapkan evaluasi berkelanjutan pada otomatisasi AI, keamanan berlapis, dan performa sistem kritis.",
        en: "Institutionalize continuous evaluation across AI pipelines, layered security, and mission-critical SLAs.",
      },
      {
        id: "Pertahankan ketangkasan arsitektur melalui tinjauan teknis berkala dan pengurangan utang teknis.",
        en: "Preserve architectural velocity through regular design reviews and proactive technical-debt management.",
      },
    ],
    nextSteps: [
      {
        id: "Jadwalkan diskusi co-engineering bersama tim senior Vinlabs untuk inisiatif strategis Anda berikutnya.",
        en: "Schedule a co-engineering discussion with Vinlabs senior engineers for your next strategic initiative.",
      },
    ],
  },
];

export function evaluateMaturity(answers: Record<string, number>) {
  const maxPerQuestion = 4;
  const totalQuestions = ASSESSMENT_QUESTIONS.length;
  const totalScore = ASSESSMENT_QUESTIONS.reduce((sum, q) => sum + (answers[q.id] || 0), 0);
  const maxScore = totalQuestions * maxPerQuestion;
  const percent = Math.round((totalScore / maxScore) * 100);

  const dimensionScores = ASSESSMENT_QUESTIONS.map((q) => {
    const score = answers[q.id] || 0;
    return {
      dimensionId: q.dimensionId,
      label: q.dimensionLabel,
      score,
      maxScore: maxPerQuestion,
      percent: Math.round((score / maxPerQuestion) * 100),
    };
  });

  const band =
    MATURITY_BANDS.find((b) => percent >= b.minPercent && percent <= b.maxPercent) ||
    MATURITY_BANDS[0];

  return {
    totalScore,
    maxScore,
    percent,
    dimensionScores,
    band,
  };
}
