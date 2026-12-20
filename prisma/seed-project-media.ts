import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // 1. SIM RS — Private IP (2 real screenshots)
  await prisma.project.updateMany({
    where: { slug: "simrs-rumah-sakit-mata-undaan" },
    data: {
      code: "CS-01",
      thumbnailUrl: "/images/projects/simrs-dashboard.jpg",
      galleryImages: JSON.stringify([
        "/images/projects/simrs-dashboard.jpg",
        "/images/projects/simrs-pendaftaran.jpg",
      ]),
      displayOrder: 1,
    },
  });

  // 2. Bersamamu Mobile App (Play Store & App Store)
  await prisma.project.updateMany({
    where: { slug: "bersamamu-hospital-customer-app" },
    data: {
      code: "CS-02",
      thumbnailUrl: "/images/projects/bersamamu-app.jpg",
      galleryImages: JSON.stringify(["/images/projects/bersamamu-app.jpg"]),
      displayOrder: 2,
    },
  });

  // 3. evoHRIS Website (RS Mata Undaan — Private IP + real screenshot)
  await prisma.project.upsert({
    where: { slug: "evohris-web-rsmu" },
    update: {
      code: "CS-03",
      titleId: "evoHRIS — Sistem Informasi SDM Berbasis Web (RS Mata Undaan)",
      titleEn: "evoHRIS — Web-Based HRIS Platform (RS Mata Undaan)",
      industryId: "Kesehatan & Enterprise HR",
      industryEn: "Healthcare & Enterprise HR",
      engagementTypeId: "Enterprise Web HRIS · Rumah Sakit Mata Undaan",
      engagementTypeEn: "Enterprise Web HRIS · Rumah Sakit Mata Undaan",
      overviewId:
        "Portal web Sistem Informasi Sumber Daya Manusia (evoHRIS) terpadu untuk seluruh pegawai RS Mata Undaan Surabaya—mengelola data pegawai, presensi harian, pengajuan & saldo cuti, eKinerja, hingga penggajian dan slip gaji.",
      overviewEn:
        "Unified web-based Human Resource Information System (evoHRIS) for RS Mata Undaan Surabaya—centralizing employee profiles, daily attendance, leave balances, eKinerja performance tracking, and payroll slips.",
      challengeId:
        "Administrasi kepegawaian, presensi, penilaian eKinerja, serta penggajian rumah sakit membutuhkan satu portal internal yang aman dan terintegrasi antar-unit.",
      challengeEn:
        "Hospital HR administration, attendance, eKinerja performance reviews, and payroll required a single secure internal web portal.",
      solutionApproachId:
        "Merancang aplikasi web evoHRIS di jaringan privat rumah sakit dengan modul Data Pegawai, Presensi, Cuti, eKinerja, dan Penggajian yang terhubung langsung dengan aplikasi mobile E-SdmMU.",
      solutionApproachEn:
        "Engineered the evoHRIS web platform on the hospital's private network covering Employee Data, Attendance, Leave, eKinerja, and Payroll, synchronized with the E-SdmMU mobile app.",
      techStack: JSON.stringify(["PHP", "Laravel", "Golang", "MySQL", "Private Network"]),
      thumbnailUrl: "/images/projects/evohris-web.jpg",
      galleryImages: JSON.stringify(["/images/projects/evohris-web.jpg"]),
      visualAccent: "layers",
      status: "PUBLISHED",
      isSampleTemplate: false,
      displayOrder: 3,
      publishedAt: new Date(),
    },
    create: {
      slug: "evohris-web-rsmu",
      code: "CS-03",
      titleId: "evoHRIS — Sistem Informasi SDM Berbasis Web (RS Mata Undaan)",
      titleEn: "evoHRIS — Web-Based HRIS Platform (RS Mata Undaan)",
      industryId: "Kesehatan & Enterprise HR",
      industryEn: "Healthcare & Enterprise HR",
      engagementTypeId: "Enterprise Web HRIS · Rumah Sakit Mata Undaan",
      engagementTypeEn: "Enterprise Web HRIS · Rumah Sakit Mata Undaan",
      overviewId:
        "Portal web Sistem Informasi Sumber Daya Manusia (evoHRIS) terpadu untuk seluruh pegawai RS Mata Undaan Surabaya—mengelola data pegawai, presensi harian, pengajuan & saldo cuti, eKinerja, hingga penggajian dan slip gaji.",
      overviewEn:
        "Unified web-based Human Resource Information System (evoHRIS) for RS Mata Undaan Surabaya—centralizing employee profiles, daily attendance, leave balances, eKinerja performance tracking, and payroll slips.",
      challengeId:
        "Administrasi kepegawaian, presensi, penilaian eKinerja, serta penggajian rumah sakit membutuhkan satu portal internal yang aman dan terintegrasi antar-unit.",
      challengeEn:
        "Hospital HR administration, attendance, eKinerja performance reviews, and payroll required a single secure internal web portal.",
      solutionApproachId:
        "Merancang aplikasi web evoHRIS di jaringan privat rumah sakit dengan modul Data Pegawai, Presensi, Cuti, eKinerja, dan Penggajian yang terhubung langsung dengan aplikasi mobile E-SdmMU.",
      solutionApproachEn:
        "Engineered the evoHRIS web platform on the hospital's private network covering Employee Data, Attendance, Leave, eKinerja, and Payroll, synchronized with the E-SdmMU mobile app.",
      techStack: JSON.stringify(["PHP", "Laravel", "Golang", "MySQL", "Private Network"]),
      thumbnailUrl: "/images/projects/evohris-web.jpg",
      galleryImages: JSON.stringify(["/images/projects/evohris-web.jpg"]),
      visualAccent: "layers",
      status: "PUBLISHED",
      isSampleTemplate: false,
      seoTitle: "evoHRIS — Web-Based HRIS Platform (RS Mata Undaan)",
      seoDescription:
        "Unified HRIS web platform managing employee records, attendance, leave, eKinerja, and payroll for RS Mata Undaan Surabaya.",
      displayOrder: 3,
      publishedAt: new Date(),
    },
  });

  // 4. E-SdmMU (Presensi & HRIS Mobile — App Store & Play Store)
  await prisma.project.updateMany({
    where: { slug: "esdm-rsmu-hris-employee-app" },
    data: {
      code: "CS-04",
      titleId: "E-SdmMU — Aplikasi Mobile Presensi & HRIS (Play Store & App Store)",
      titleEn: "E-SdmMU — Mobile Attendance & HRIS App (Play Store & App Store)",
      thumbnailUrl: "/images/projects/esdmmu-app.jpg",
      galleryImages: JSON.stringify(["/images/projects/esdmmu-app.jpg"]),
      displayOrder: 4,
    },
  });

  // 5. Mini ERP BGTech Indonesia (Web Portal + Mobile Play Store + real screenshot)
  await prisma.project.updateMany({
    where: { slug: "mini-erp-sales-management-bgtech" },
    data: {
      code: "CS-05",
      titleId: "Mini ERP & Sales Management — BGTech Indonesia (Web & Mobile)",
      titleEn: "Mini ERP & Sales Management — BGTech Indonesia (Web & Mobile)",
      thumbnailUrl: "/images/projects/bgtech-erp.jpg",
      galleryImages: JSON.stringify(["/images/projects/bgtech-erp.jpg"]),
      displayOrder: 5,
    },
  });

  // 6. Nadine — PTPN I (BUMN) Sistem Naskah Dinas Online Mobile (Play Store)
  await prisma.project.updateMany({
    where: { slug: "mobile-e-office-onfarm-ptpn1" },
    data: {
      code: "CS-06",
      titleId: "Nadine — Sistem Naskah Dinas Online Mobile (PTPN I BUMN)",
      titleEn: "Nadine — Mobile E-Office & Official Document System (PTPN I BUMN)",
      industryId: "BUMN & Agribisnis",
      industryEn: "State-Owned Enterprise (BUMN) & Agribusiness",
      overviewId:
        "Aplikasi mobile Sistem Naskah Dinas Online (Nadine) untuk PT Perkebunan Nusantara I (BUMN) berbasis Flutter dengan fitur persetujuan digital, pelacakan surat & dokumen dinas, serta notifikasi real-time.",
      overviewEn:
        "Mobile Official Document & E-Office System (Nadine) for PT Perkebunan Nusantara I (State-Owned Enterprise / BUMN), built with Flutter featuring digital approvals, document tracking, and real-time notifications.",
      thumbnailUrl: "/images/projects/nadine-app.jpg",
      galleryImages: JSON.stringify(["/images/projects/nadine-app.jpg"]),
      displayOrder: 6,
    },
  });

  // Move Stechoq LMS to CS-07
  await prisma.project.updateMany({
    where: { slug: "stechoq-academy-lms-platform" },
    data: {
      code: "CS-07",
      thumbnailUrl: "/images/projects/stechoq-lms.jpg",
      galleryImages: JSON.stringify(["/images/projects/stechoq-lms.jpg"]),
      displayOrder: 7,
    },
  });

  console.log("[project-media] All 6+ projects updated with screenshots & official links metadata!");
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
