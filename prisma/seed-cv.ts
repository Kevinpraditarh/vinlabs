import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const REAL_PROJECTS = [
  {
    slug: "simrs-rumah-sakit-mata-undaan",
    code: "CS-01",
    titleId: "Sistem Informasi Manajemen Rumah Sakit (SIM RS)",
    titleEn: "Hospital Management Information System (SIM RS)",
    industryId: "Kesehatan (Healthcare)",
    industryEn: "Healthcare",
    engagementTypeId: "Enterprise Healthcare System · Rumah Sakit Mata Undaan",
    engagementTypeEn: "Enterprise Healthcare System · Rumah Sakit Mata Undaan",
    overviewId:
      "Pengembangan dan penyempurnaan Sistem Informasi Manajemen Rumah Sakit (SIM RS) menyeluruh yang mencakup pendaftaran pasien, manajemen rekam medis, penjadwalan kunjungan, otomatisasi penagihan, serta integrasi layanan eksternal BPJS.",
    overviewEn:
      "End-to-end development and enhancement of a Hospital Management Information System (SIM RS) covering patient registration, medical record management, appointment scheduling, billing automation, and external BPJS interoperability.",
    challengeId:
      "Operasional rumah sakit membutuhkan alur layanan pasien yang cepat, akurat, dan terhubung langsung antar-unit pendaftaran, rekam medis, poli, hingga penagihan dan klaim BPJS tanpa hambatan input berulang.",
    challengeEn:
      "Hospital operations require fast, accurate patient workflows connecting registration, medical records, outpatient clinics, billing, and external BPJS services without manual friction or data silos.",
    solutionApproachId:
      "Membangun arsitektur full-stack mencakup backend, struktur database relasional, dan antarmuka operasional, dilengkapi integrasi API ke layanan eksternal BPJS serta dukungan keamanan jaringan rumah sakit (Firewall, VLAN, VPN).",
    solutionApproachEn:
      "Engineered the full-stack architecture across backend services, relational database schemas, and operational frontend modules—paired with seamless BPJS API interoperability and hospital network hardening (Firewall, VLAN, VPN).",
    techStack: ["PHP", "Laravel", "MySQL", "JavaScript", "BPJS API", "Network Security"],
    implementationProcess: [
      {
        stage: "01",
        title: { id: "Pemetaan Alur Layanan Rumah Sakit", en: "Hospital Workflow Mapping" },
        detail: {
          id: "Analisis kebutuhan pendaftaran, rekam medis, jadwal dokter, dan alur penagihan pasien.",
          en: "Analyzed patient registration, medical records, clinic scheduling, and billing workflows.",
        },
      },
      {
        stage: "02",
        title: { id: "Pengembangan Full-Stack & Database", en: "Full-Stack & Database Engineering" },
        detail: {
          id: "Implementasi modul inti SIM RS di sisi backend, database relasional, dan antarmuka pengguna.",
          en: "Built core SIM RS backend services, relational schemas, and operational web interfaces.",
        },
      },
      {
        stage: "03",
        title: { id: "Integrasi BPJS & Infrastruktur Jaringan", en: "BPJS Integration & Network Readiness" },
        detail: {
          id: "Integrasi interoperabilitas layanan eksternal BPJS serta pengamanan akses dokter jarak jauh melalui VPN & VLAN.",
          en: "Integrated external BPJS interoperability and secured remote physician access via Firewall, VLAN, and VPN.",
        },
      },
    ],
    expectedOutcomes: [
      {
        id: "Menyatukan pendaftaran pasien, rekam medis, penjadwalan, dan penagihan dalam satu sistem terpadu.",
        en: "Unified patient registration, medical records, appointment scheduling, and billing automation.",
      },
      {
        id: "Interoperabilitas langsung dengan layanan eksternal BPJS untuk kelancaran operasional rumah sakit.",
        en: "Seamless interoperability with external BPJS services supporting daily hospital operations.",
      },
    ],
    architectureHighlights: [
      { id: "Integrasi interoperabilitas BPJS", en: "External BPJS API interoperability" },
      { id: "Otomatisasi pendaftaran hingga penagihan", en: "End-to-end registration to billing workflow" },
      { id: "Keamanan akses jaringan (Firewall, VLAN, VPN)", en: "Hardened hospital network (Firewall, VLAN, VPN)" },
    ],
    visualAccent: "nodes",
    displayOrder: 1,
  },
  {
    slug: "bersamamu-hospital-customer-app",
    code: "CS-02",
    titleId: "Bersamamu — Aplikasi Mobile Layanan Pasien Rumah Sakit",
    titleEn: "Bersamamu — Hospital Customer Mobile App (Play Store & App Store)",
    industryId: "Kesehatan (Healthcare)",
    industryEn: "Healthcare",
    engagementTypeId: "Mobile Application · Rumah Sakit Mata Undaan",
    engagementTypeEn: "Mobile Application · Rumah Sakit Mata Undaan",
    overviewId:
      "Aplikasi mobile lintas platform (Android & iOS) berbasis Flutter dan backend Laravel yang memudahkan pasien melakukan pendaftaran kunjungan rawat jalan secara online untuk klinik eksekutif, reguler, maupun premium.",
    overviewEn:
      "Cross-platform mobile application built with Flutter and a Laravel backend—available on Play Store and App Store—enabling hospital patients to book online outpatient appointments across executive, regular, and premium clinics.",
    challengeId:
      "Antrean pendaftaran manual di rumah sakit dapat memperlama waktu tunggu pasien dan meningkatkan beban administratif di meja registrasi.",
    challengeEn:
      "Manual on-site registration queues increase patient waiting times and administrative workload at outpatient reception desks.",
    solutionApproachId:
      "Mengembangkan aplikasi mobile Flutter dengan pengalaman pendaftaran online yang ringkas, terhubung langsung ke backend Laravel dan sistem jadwal layanan klinik rumah sakit.",
    solutionApproachEn:
      "Developed a responsive Flutter mobile app connected to a Laravel backend API, streamlining online appointment booking across clinic tiers with reliable synchronization to hospital service management.",
    techStack: ["Flutter", "Dart", "Laravel", "PHP", "MySQL", "REST API"],
    implementationProcess: [
      {
        stage: "01",
        title: { id: "Desain Alur Pendaftaran Pasien", en: "Patient Booking Journey Design" },
        detail: {
          id: "Merancang alur pemesanan kunjungan online untuk poli eksekutif, reguler, dan premium.",
          en: "Structured intuitive outpatient booking flows across executive, regular, and premium clinics.",
        },
      },
      {
        stage: "02",
        title: { id: "Pengembangan Flutter & API Laravel", en: "Flutter App & Laravel API Build" },
        detail: {
          id: "Implementasi antarmuka mobile lintas platform dan integrasi endpoint backend yang aman.",
          en: "Engineered cross-platform Flutter UI integrated with authenticated Laravel backend APIs.",
        },
      },
      {
        stage: "03",
        title: { id: "Rilis Play Store & App Store", en: "Play Store & App Store Delivery" },
        detail: {
          id: "Pengujian perangkat menyeluruh dan publikasi aplikasi bagi pasien Rumah Sakit Mata Undaan.",
          en: "Verified cross-device stability and published for Rumah Sakit Mata Undaan patients.",
        },
      },
    ],
    expectedOutcomes: [
      {
        id: "Mempermudah pasien mendaftar rawat jalan secara online kapan saja melalui Play Store & App Store.",
        en: "Empowered patients to book outpatient appointments online via Google Play Store and Apple App Store.",
      },
      {
        id: "Mempercepat proses registrasi dan meningkatkan kenyamanan pengalaman layanan rumah sakit.",
        en: "Streamlined registration workflows and elevated patient experience across outpatient clinics.",
      },
    ],
    architectureHighlights: [
      { id: "Aplikasi lintas platform Flutter (Android & iOS)", en: "Cross-platform Flutter app (Android & iOS)" },
      { id: "Backend Laravel terintegrasi jadwal klinik", en: "Laravel backend synced with clinic schedules" },
      { id: "Dukungan poli eksekutif, reguler & premium", en: "Multi-tier executive, regular & premium clinic booking" },
    ],
    visualAccent: "grid",
    displayOrder: 2,
  },
  {
    slug: "esdm-rsmu-hris-employee-app",
    code: "CS-03",
    titleId: "E-Sdm RSMU — Aplikasi Mobile HRIS & Absensi Karyawan",
    titleEn: "E-Sdm RSMU — HRIS Employee Management Mobile App",
    industryId: "Kesehatan & Enterprise HR",
    industryEn: "Healthcare & Enterprise HR",
    engagementTypeId: "Mobile HRIS · Rumah Sakit Mata Undaan",
    engagementTypeEn: "Mobile HRIS · Rumah Sakit Mata Undaan",
    overviewId:
      "Aplikasi Human Resource Information System (HRIS) berbasis Flutter dan backend Golang untuk otomatisasi pencatatan kehadiran karyawan, pengajuan cuti, izin, dan manajemen lembur di lingkungan rumah sakit.",
    overviewEn:
      "A Human Resource Information System (HRIS) mobile application built with Flutter and a Golang backend to streamline employee attendance tracking, leave requests, permissions, and overtime management.",
    challengeId:
      "Pengelolaan absensi, pengajuan cuti, izin, dan lembur karyawan secara manual menyulitkan rekapitulasi tim SDM serta memperlambat proses persetujuan.",
    challengeEn:
      "Manual attendance logging, leave approvals, and overtime tracking create administrative delays and reconciliation overhead for HR teams.",
    solutionApproachId:
      "Membangun frontend mobile Flutter yang responsif dipadukan dengan backend Golang berkinerja tinggi untuk pemrosesan data kehadiran yang cepat, skalabel, dan terintegrasi dengan alur kerja SDM.",
    solutionApproachEn:
      "Engineered both the Flutter mobile frontend and a high-concurrency Golang backend covering attendance tracking, leave/permission workflows, and overtime management integrated with existing HR processes.",
    techStack: ["Flutter", "Dart", "Golang", "MySQL", "REST API"],
    implementationProcess: [
      {
        stage: "01",
        title: { id: "Analisis Alur SDM & Aturan Kehadiran", en: "HR Workflow & Policy Modeling" },
        detail: {
          id: "Memetakan aturan absensi, cuti, izin, dan lembur sesuai kebijakan internal rumah sakit.",
          en: "Modeled attendance rules, leave balances, permissions, and overtime policies.",
        },
      },
      {
        stage: "02",
        title: { id: "Pengembangan Backend Golang & Mobile Flutter", en: "Golang Backend & Flutter Mobile Build" },
        detail: {
          id: "Membangun layanan API Golang yang cepat dan antarmuka mobile karyawan yang mudah digunakan.",
          en: "Built performant Golang API services paired with an intuitive Flutter mobile experience.",
        },
      },
      {
        stage: "03",
        title: { id: "Integrasi Alur Kerja HR", en: "HR Operations Integration" },
        detail: {
          id: "Menghubungkan data kehadiran dan pengajuan karyawan agar siap diolah oleh tim SDM.",
          en: "Ensured clean data processing and seamless integration with existing HR workflows.",
        },
      },
    ],
    expectedOutcomes: [
      {
        id: "Mengotomatisasi pencatatan kehadiran, pengajuan cuti, izin, dan manajemen lembur seluruh karyawan.",
        en: "Automated attendance tracking, leave requests, permissions, and overtime management workforce-wide.",
      },
    ],
    architectureHighlights: [
      { id: "Backend Golang berkinerja tinggi", en: "High-concurrency Golang backend" },
      { id: "Antarmuka mobile Flutter lintas perangkat", en: "Cross-platform Flutter employee app" },
      { id: "Terintegrasi dengan alur kerja SDM eksisting", en: "Integrated with existing HR workflows" },
    ],
    visualAccent: "layers",
    displayOrder: 3,
  },
  {
    slug: "mini-erp-sales-management-bgtech",
    code: "CS-04",
    titleId: "Mini ERP & Sistem Manajemen Penjualan — BGTech",
    titleEn: "Mini ERP & Sales Management System — BGTech",
    industryId: "Keamanan & Sistem CCTV (B2B)",
    industryEn: "Security & CCTV Systems (B2B)",
    engagementTypeId: "Enterprise Mini ERP · BGTech",
    engagementTypeEn: "Enterprise Mini ERP · BGTech",
    overviewId:
      "Sistem Mini ERP khusus perusahaan CCTV & Security System yang mencakup pembuatan penawaran (quotation) dan faktur (invoice) berkop surat dinamis, dasbor visualisasi penjualan & pendapatan, serta ekspor laporan PDF, Excel, dan Word.",
    overviewEn:
      "Custom Mini ERP platform for a CCTV & Security System company featuring dynamic letterhead quotation and invoice generation, sales & revenue dashboards, master data management, and PDF/Excel/Word report exports.",
    challengeId:
      "Pembuatan dokumen penawaran dan faktur secara manual serta pelaporan penjualan per tenaga sales membutuhkan waktu lama dan rentan ketidakkonsistenan format.",
    challengeEn:
      "Manual quotation/invoice preparation and fragmented sales tracking slowed commercial turnaround and hindered real-time revenue visibility.",
    solutionApproachId:
      "Merancang struktur database relasional yang rapi (produk, pengguna, kota, transaksi) dengan modul quotation/invoice otomatis berkop perusahaan, dasbor analitik pendapatan, dan generator ekspor multi-format.",
    solutionApproachEn:
      "Architected a normalized relational database paired with automated letterhead quotation/invoice generation, overall & per-salesperson revenue dashboards, and multi-format PDF, Excel, and Word reporting.",
    techStack: ["PHP", "Laravel", "JavaScript", "MySQL", "PDF / Excel / Word Export"],
    implementationProcess: [
      {
        stage: "01",
        title: { id: "Desain Skema Database Relasional", en: "Relational Database Architecture" },
        detail: {
          id: "Menyusun tabel master data (pengguna, produk, kota) serta relasi transaksi penawaran dan faktur.",
          en: "Designed normalized tables, foreign keys, and master data structures for products, users, and cities.",
        },
      },
      {
        stage: "02",
        title: { id: "Modul Quotation, Invoice & Ekspor Dokumen", en: "Quotation, Invoice & Multi-Format Export" },
        detail: {
          id: "Membangun generator penawaran & invoice dengan kop surat perusahaan otomatis serta ekspor PDF, Excel, dan Word.",
          en: "Implemented dynamic letterhead quotation/invoice generation plus PDF, Excel, and Word report exports.",
        },
      },
      {
        stage: "03",
        title: { id: "Dasbor Analitik Penjualan & Pendapatan", en: "Sales & Revenue Analytics Dashboard" },
        detail: {
          id: "Menyajikan visualisasi performa penjualan keseluruhan maupun per tenaga sales untuk manajemen.",
          en: "Built interactive dashboards tracking overall revenue and individual salesperson performance.",
        },
      },
    ],
    expectedOutcomes: [
      {
        id: "Mempercepat pembuatan penawaran dan faktur berkop surat resmi dengan pelaporan otomatis dalam format PDF, Excel, dan Word.",
        en: "Standardized quotation and invoicing with automated PDF, Excel, and Word reporting.",
      },
    ],
    architectureHighlights: [
      { id: "Template kop surat dinamis untuk quotation & invoice", en: "Dynamic letterhead quotation & invoice engine" },
      { id: "Ekspor laporan multi-format (PDF, Excel, Word)", en: "Multi-format reporting (PDF, Excel, Word)" },
      { id: "Visualisasi penjualan keseluruhan & per sales", en: "Overall & per-salesperson revenue dashboards" },
    ],
    visualAccent: "grid",
    displayOrder: 4,
  },
  {
    slug: "mobile-e-office-onfarm-ptpn1",
    code: "CS-05",
    titleId: "Mobile E-Office & Sistem Monitoring Onfarm — PTPN I Regional 4",
    titleEn: "Mobile E-Office & Onfarm Plantation Monitoring — PTPN I Regional 4",
    industryId: "Agribisnis & Perkebunan",
    industryEn: "Agribusiness & Plantation",
    engagementTypeId: "Enterprise Web & Mobile · PT Perkebunan Nusantara I Regional 4",
    engagementTypeEn: "Enterprise Web & Mobile · PT Perkebunan Nusantara I Regional 4",
    overviewId:
      "Digitalisasi operasional perkebunan melalui aplikasi Mobile E-Office berbasis Flutter (persetujuan digital, pelacakan dokumen, notifikasi real-time) serta sistem web Onfarm untuk pemantauan tebu dari panen hingga penggilingan.",
    overviewEn:
      "Operational digitalization combining a Flutter Mobile E-Office app (digital approvals, document tracking, real-time notifications) and a web-based Onfarm system monitoring sugar cane from plantation harvesting to factory milling.",
    challengeId:
      "Proses persetujuan dokumen berbasis kertas dan pencatatan pemantauan panen tebu lintas unit kerja membutuhkan transparansi dan kecepatan pelaporan bagi manajemen.",
    challengeEn:
      "Paper-based approval chains and multi-unit harvest-to-milling reporting required faster visibility and reliable digital tracking across plantation work units.",
    solutionApproachId:
      "Mengintegrasikan aplikasi mobile Flutter dengan backend API untuk alur E-Office tanpa kertas, serta membangun sistem pelaporan perkebunan berbasis Laravel, JavaScript, dan MySQL.",
    solutionApproachEn:
      "Delivered Flutter mobile UI and API integration for paperless E-Office workflows alongside a Laravel, JavaScript, and MySQL web reporting system for plantation-to-milling monitoring.",
    techStack: ["Flutter", "Laravel", "PHP", "JavaScript", "MySQL", "REST API"],
    implementationProcess: [
      {
        stage: "01",
        title: { id: "Kolaborasi Tim Produksi & Manajemen", en: "Production & Management Alignment" },
        detail: {
          id: "Menyelaraskan kebutuhan pelaporan panen-giling dan alur persetujuan dokumen lintas unit.",
          en: "Collaborated with production teams, developers, and management to define reporting requirements.",
        },
      },
      {
        stage: "02",
        title: { id: "Pengembangan Web Onfarm & Mobile E-Office", en: "Onfarm Web & Flutter E-Office Build" },
        detail: {
          id: "Implementasi slicing UI/UX Flutter, integrasi API, logika aplikasi mobile, dan skema database MySQL.",
          en: "Implemented Flutter UI slicing, backend API integration, mobile business logic, and MySQL schemas.",
        },
      },
    ],
    expectedOutcomes: [
      {
        id: "Mengurangi ketergantungan dokumen kertas melalui persetujuan digital dan pemantauan panen terstruktur.",
        en: "Reduced paper dependency via digital approvals and structured plantation-to-milling visibility.",
      },
    ],
    architectureHighlights: [
      { id: "Persetujuan digital & pelacakan dokumen real-time", en: "Digital approvals & real-time document tracking" },
      { id: "Pemantauan tebu dari kebun hingga pabrik gula", en: "End-to-end harvest-to-milling monitoring" },
    ],
    visualAccent: "nodes",
    displayOrder: 5,
  },
  {
    slug: "stechoq-academy-lms-platform",
    code: "CS-06",
    titleId: "Platform Learning Management System (LMS) — Stechoq Academy",
    titleEn: "Stechoq Academy Learning Management System (LMS)",
    industryId: "Pendidikan & EdTech",
    industryEn: "Education & EdTech",
    engagementTypeId: "Backend Engineering · PT Stechoq Robotika Indonesia",
    engagementTypeEn: "Backend Engineering · PT Stechoq Robotika Indonesia",
    overviewId:
      "Pengembangan backend platform Learning Management System (LMS) untuk program Studi Independen di PT Stechoq Robotika Indonesia menggunakan PHP dan MySQL, berkolaborasi erat dengan tim desain UI/UX.",
    overviewEn:
      "Server-side backend architecture for the Stechoq Academy Learning Management System (LMS) supporting the Studi Independent program at PT Stechoq Robotika Indonesia using PHP and MySQL.",
    challengeId:
      "Program pembelajaran terstruktur membutuhkan platform LMS yang andal untuk mengelola materi, peserta, dan alur belajar secara tersentralisasi.",
    challengeEn:
      "Structured cohort learning programs require a dependable centralized LMS backend to manage curriculum, participants, and learning progress.",
    solutionApproachId:
      "Merancang dan membangun layanan backend PHP dengan database MySQL yang terstruktur serta menyelaraskan kontrak data secara erat bersama tim desain UI/UX.",
    solutionApproachEn:
      "Engineered structured PHP server-side modules and MySQL database schemas in close collaboration with the UI/UX design team.",
    techStack: ["PHP", "MySQL", "REST API", "UI/UX Collaboration"],
    implementationProcess: [
      {
        stage: "01",
        title: { id: "Kolaborasi UI/UX & Perancangan Data", en: "UI/UX Alignment & Data Modeling" },
        detail: {
          id: "Menyelaraskan kebutuhan antarmuka pembelajaran dengan struktur tabel database MySQL.",
          en: "Aligned learning interface requirements with relational MySQL database design.",
        },
      },
      {
        stage: "02",
        title: { id: "Pengembangan Backend LMS", en: "LMS Backend Engineering" },
        detail: {
          id: "Membangun logika server-side PHP untuk mendukung operasional platform Stechoq Academy.",
          en: "Implemented server-side PHP logic powering the Stechoq Academy platform.",
        },
      },
    ],
    expectedOutcomes: [
      {
        id: "Menghadirkan fondasi backend LMS yang terstruktur untuk mendukung program Studi Independen.",
        en: "Delivered a structured LMS backend foundation supporting the Studi Independent program.",
      },
    ],
    architectureHighlights: [
      { id: "Arsitektur backend PHP & MySQL terstruktur", en: "Structured PHP & MySQL backend" },
      { id: "Kolaborasi lintas fungsi dengan tim UI/UX", en: "Cross-functional UI/UX engineering alignment" },
    ],
    visualAccent: "layers",
    displayOrder: 6,
  },
];

async function main() {
  // 1. Update SiteSetting with verified details from CV
  await prisma.siteSetting.upsert({
    where: { id: "default" },
    update: {
      contactEmail: "pradita312@gmail.com",
      whatsappNumber: "62895638040894",
      officeAddressId: "Surabaya, Jawa Timur, Indonesia",
      officeAddressEn: "Surabaya, East Java, Indonesia",
      businessHoursId: "Senin–Jumat, 09.00–18.00 WIB",
      businessHoursEn: "Monday–Friday, 09:00–18:00 WIB",
      githubUrl: "https://github.com/Kevinpraditarh",
    },
    create: {
      id: "default",
      contactEmail: "pradita312@gmail.com",
      whatsappNumber: "62895638040894",
      officeAddressId: "Surabaya, Jawa Timur, Indonesia",
      officeAddressEn: "Surabaya, East Java, Indonesia",
      businessHoursId: "Senin–Jumat, 09.00–18.00 WIB",
      businessHoursEn: "Monday–Friday, 09:00–18:00 WIB",
      githubUrl: "https://github.com/Kevinpraditarh",
    },
  });
  console.log("[seed-cv] SiteSetting updated with verified Surabaya location, WhatsApp, Email & GitHub");

  // 2. Unpublish old sample templates so only real CV projects appear on public site
  await prisma.project.updateMany({
    where: { isSampleTemplate: true },
    data: { status: "DRAFT" },
  });

  // 3. Upsert all 6 real CV projects as PUBLISHED
  for (const proj of REAL_PROJECTS) {
    await prisma.project.upsert({
      where: { slug: proj.slug },
      update: {
        code: proj.code,
        titleId: proj.titleId,
        titleEn: proj.titleEn,
        industryId: proj.industryId,
        industryEn: proj.industryEn,
        engagementTypeId: proj.engagementTypeId,
        engagementTypeEn: proj.engagementTypeEn,
        overviewId: proj.overviewId,
        overviewEn: proj.overviewEn,
        challengeId: proj.challengeId,
        challengeEn: proj.challengeEn,
        solutionApproachId: proj.solutionApproachId,
        solutionApproachEn: proj.solutionApproachEn,
        techStack: JSON.stringify(proj.techStack),
        implementationProcess: JSON.stringify(proj.implementationProcess),
        expectedOutcomes: JSON.stringify(proj.expectedOutcomes),
        architectureHighlights: JSON.stringify(proj.architectureHighlights),
        visualAccent: proj.visualAccent,
        status: "PUBLISHED",
        isSampleTemplate: false,
        seoTitle: proj.titleEn,
        seoDescription: proj.overviewEn,
        displayOrder: proj.displayOrder,
        publishedAt: new Date(),
      },
      create: {
        slug: proj.slug,
        code: proj.code,
        titleId: proj.titleId,
        titleEn: proj.titleEn,
        industryId: proj.industryId,
        industryEn: proj.industryEn,
        engagementTypeId: proj.engagementTypeId,
        engagementTypeEn: proj.engagementTypeEn,
        overviewId: proj.overviewId,
        overviewEn: proj.overviewEn,
        challengeId: proj.challengeId,
        challengeEn: proj.challengeEn,
        solutionApproachId: proj.solutionApproachId,
        solutionApproachEn: proj.solutionApproachEn,
        techStack: JSON.stringify(proj.techStack),
        implementationProcess: JSON.stringify(proj.implementationProcess),
        expectedOutcomes: JSON.stringify(proj.expectedOutcomes),
        architectureHighlights: JSON.stringify(proj.architectureHighlights),
        visualAccent: proj.visualAccent,
        status: "PUBLISHED",
        isSampleTemplate: false,
        seoTitle: proj.titleEn,
        seoDescription: proj.overviewEn,
        displayOrder: proj.displayOrder,
        publishedAt: new Date(),
      },
    });
  }
  console.log(`[seed-cv] ${REAL_PROJECTS.length} real CV projects published to Supabase!`);
}

main()
  .catch((err) => {
    console.error("[seed-cv] Error:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
