import type { LocalizedText } from "@/types/content";

export interface FaqItem {
  code: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    code: "Q-01",
    question: {
      id: "Layanan apa saja yang disediakan Vinslab Teknologi Indonesia?",
      en: "What services does Vinslab Teknologi Indonesia provide?",
    },
    answer: {
      id: "Sebagai software house berbasis di Surabaya, Vinslab menyediakan jasa pembuatan custom software, website perusahaan, aplikasi mobile Android & iOS (Flutter), sistem enterprise (SIM RS, HRIS, Mini ERP, e-Office), integrasi API eksternal (BPJS, SatuSehat, Payment Gateway), otomasi bisnis berbasis AI, infrastruktur cloud, hingga desain UI/UX dan konsultasi transformasi digital.",
      en: "Based in Surabaya, Vinslab delivers custom software development, enterprise web applications, cross-platform mobile apps (Android & iOS with Flutter), enterprise systems (Hospital SIM RS, HRIS, Mini ERP, e-Office), third-party API integrations, AI workflow automation, cloud infrastructure, UI/UX design, and IT consulting.",
    },
  },
  {
    code: "Q-02",
    question: {
      id: "Berapa estimasi biaya dan waktu pembuatan aplikasi atau website custom?",
      en: "How much does a custom web or mobile application cost and how long does it take?",
    },
    answer: {
      id: "Biaya dan timeline bergantung pada kompleksitas fitur, platform (Web, Android, iOS), serta integrasi sistem yang dibutuhkan. Anda dapat menghitung simulasi anggaran dan durasi proyek secara transparan dan gratis melalui halaman Kalkulator Estimasi Proyek (/estimator) kami, lengkap dengan ringkasan PDF.",
      en: "Budget and timeline depend on feature complexity, target platforms (Web, Android, iOS), and required integrations. You can generate a transparent baseline estimate and executive PDF summary anytime using our free Project Cost Estimator (/estimator).",
    },
  },
  {
    code: "Q-03",
    question: {
      id: "Apakah Vinslab hanya melayani klien di Surabaya, atau seluruh Indonesia?",
      en: "Does Vinslab only serve clients in Surabaya, or across Indonesia?",
    },
    answer: {
      id: "Kantor kami berlokasi di Surabaya, Jawa Timur, namun kami melayani perusahaan, rumah sakit, distributor industri, dan institusi di seluruh Indonesia—mulai dari Jakarta, Jawa Tengah, Jawa Timur, hingga jaringan bisnis berskala nasional dengan dukungan kolaborasi remote maupun pendampingan langsung sesuai kebutuhan.",
      en: "While our headquarters are in Surabaya, East Java, we serve enterprises, hospitals, industrial distributors, and institutions across all of Indonesia—including Jakarta, Central Java, East Java, and nationwide multi-branch organizations.",
    },
  },
  {
    code: "Q-04",
    question: {
      id: "Apakah Vinslab berpengalaman membangun sistem enterprise seperti SIM RS, HRIS, dan Mini ERP?",
      en: "Does Vinslab have experience building enterprise systems like Hospital SIM RS, HRIS, and Mini ERP?",
    },
    answer: {
      id: "Ya. Portofolio kami mencakup pengembangan dan penyempurnaan Sistem Informasi Manajemen Rumah Sakit (SIM RS) terintegrasi BPJS, aplikasi pendaftaran pasien mobile (Android & iOS), sistem HRIS & presensi mobile pegawai, Mini ERP operasional & stok, hingga aplikasi sistem naskah dinas elektronik.",
      en: "Yes. Our track record includes Hospital Management Information Systems (SIM RS) with external healthcare API integrations, mobile patient apps on Play Store & App Store, web and mobile HRIS & attendance platforms, operational Mini ERP suites, and enterprise e-Office applications.",
    },
  },
  {
    code: "Q-05",
    question: {
      id: "Bagaimana standar keamanan data dan kepemilikan source code di Vinslab?",
      en: "How does Vinslab handle data security and source code ownership?",
    },
    answer: {
      id: "Setiap proyek menerapkan praktik keamanan sejak rancangan awal (validasi input server-side, kontrol akses berbasis peran/RBAC, enkripsi kredensial, dan audit log). Kerahasiaan data dilindungi perjanjian NDA, dan hak kepemilikan source code diatur secara jelas serta transparan dalam kontrak kerja sama.",
      en: "Every project follows security-by-design standards (server-side validation, role-based access control, encrypted secrets, and audit logging). Data confidentiality is safeguarded under NDA, and source code ownership is explicitly defined in the project agreement.",
    },
  },
  {
    code: "Q-06",
    question: {
      id: "Apakah tersedia layanan maintenance dan pengembangan lanjutan setelah aplikasi rilis?",
      en: "Do you provide post-launch maintenance and ongoing technical support?",
    },
    answer: {
      id: "Tersedia. Tahap akhir alur kerja kami (Evolve) mencakup pemantauan performa, pembaruan keamanan, perbaikan bug, serta penambahan fitur baru seiring pertumbuhan bisnis dan jumlah pengguna sistem Anda.",
      en: "Yes. Our final delivery phase (Evolve) covers ongoing performance monitoring, security updates, bug fixes, and iterative feature expansion as your organization and user base grow.",
    },
  },
];
