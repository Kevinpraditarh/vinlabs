import type { LocalizedText } from "@/types/content";

/**
 * Editable company & site configuration.
 * Replace placeholder fields before production launch or bind to a CMS.
 */
export const SITE_CONFIG = {
  companyName: "Vinlabs Teknologi Indonesia",
  brandName: "Vinlabs",
  domain: "vinlabs.id",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://vinlabs.id",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@vinlabs.id",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
  // Clearly marked editable placeholders — do not fabricate unverified details
  placeholders: {
    officeAddress: {
      id: "[Editable: Alamat Kantor Resmi Vinlabs Teknologi Indonesia]",
      en: "[Editable: Official Office Address of Vinlabs Teknologi Indonesia]",
    },
    businessHours: {
      id: "[Editable: Jam Operasional — mis. Senin–Jumat, 09.00–18.00 WIB]",
      en: "[Editable: Business Hours — e.g., Monday–Friday, 09:00–18:00 WIB]",
    },
  },
  socialLinks: [
    {
      label: "LinkedIn",
      href: "https://linkedin.com",
      editableNote: "Replace with official Vinlabs LinkedIn URL",
    },
    {
      label: "GitHub",
      href: "https://github.com",
      editableNote: "Replace with official Vinlabs GitHub URL",
    },
    {
      label: "Instagram",
      href: "https://instagram.com",
      editableNote: "Replace with official Vinlabs Instagram URL",
    },
  ],
};

export const NAV_ITEMS: {
  id: string;
  href: string;
  label: LocalizedText;
}[] = [
  { id: "home", href: "/#hero", label: { id: "Beranda", en: "Home" } },
  { id: "about", href: "/#about", label: { id: "Tentang", en: "About" } },
  { id: "solutions", href: "/#capabilities", label: { id: "Solusi", en: "Solutions" } },
  { id: "projects", href: "/#projects", label: { id: "Proyek", en: "Projects" } },
  { id: "insights", href: "/#insights", label: { id: "Jurnal", en: "Insights" } },
  { id: "contact", href: "/#contact", label: { id: "Kontak", en: "Contact" } },
];

export const HERO_COPY = {
  eyebrow: {
    id: "DIGITAL TECHNOLOGY & ENGINEERING",
    en: "DIGITAL TECHNOLOGY & ENGINEERING",
  },
  headlineLine1: {
    id: "Engineering Possibilities.",
    en: "Engineering Possibilities.",
  },
  headlineLine2: {
    id: "Building What’s Next.",
    en: "Building What’s Next.",
  },
  subheadline: {
    id: "Kami mengubah tantangan bisnis yang kompleks menjadi solusi digital yang cerdas melalui rekayasa perangkat lunak presisi, inovasi terarah, dan teknologi yang berdampak nyata.",
    en: "We turn complex challenges into intelligent digital solutions through engineering, innovation, and purposeful technology.",
  },
  primaryCta: {
    id: "Mari Bangun Bersama",
    en: "Let's Build Something",
  },
  secondaryCta: {
    id: "Jelajahi Kapabilitas",
    en: "Explore Our Capabilities",
  },
  systemStatus: {
    id: "ARSITEKTUR SISTEM // SIAP BERKOLABORASI",
    en: "SYSTEM ARCHITECTURE // READY TO COLLABORATE",
  },
};

export const ABOUT_COPY = {
  eyebrow: {
    id: "01 // TENTANG VINLABS",
    en: "01 // ABOUT VINLABS",
  },
  headline: {
    id: "Teknologi seharusnya menyelesaikan masalah nyata, bukan sekadar menambah kerumitan.",
    en: "Technology should solve real operational challenges, never add unnecessary complexity.",
  },
  overviewParagraphs: [
    {
      id: "Vinlabs Teknologi Indonesia adalah perusahaan teknologi dan rekayasa perangkat lunak yang membantu organisasi menerjemahkan visi, tantangan operasional, dan kebutuhan transformasi digital menjadi sistem yang andal dan terukur.",
      en: "Vinlabs Teknologi Indonesia is a digital technology and software engineering company built to help organizations transform ideas, operational challenges, and modernization goals into reliable, purposeful systems.",
    },
    {
      id: "Kami memadukan kedisiplinan arsitektur rekayasa, kejelasan desain produk, serta pemahaman konteks bisnis—sehingga setiap perangkat lunak yang kami bangun siap berkembang seiring pertumbuhan perusahaan Anda.",
      en: "We combine architectural engineering discipline, intentional product design, and deep business alignment—ensuring every system we build is structured to evolve alongside your organization.",
    },
  ],
  vision: {
    label: { id: "VISI", en: "VISION" },
    text: {
      id: "Menjadi mitra rekayasa teknologi terpercaya yang mendorong standar baru kualitas perangkat lunak dan transformasi digital yang bermakna bagi bisnis di Indonesia dan tingkat global.",
      en: "To become a trusted technology engineering partner setting a high standard for software craftsmanship and meaningful digital transformation across Indonesia and beyond.",
    },
  },
  mission: {
    label: { id: "MISI", en: "MISSION" },
    items: [
      {
        id: "Merancang dan membangun solusi perangkat lunak dengan arsitektur yang bersih, aman, dan mudah dirawat jangka panjang.",
        en: "Architect and engineer software solutions with clean foundations, strong security, and long-term maintainability.",
      },
      {
        id: "Menyelaraskan keputusan teknis dengan prioritas bisnis agar setiap investasi teknologi menghasilkan nilai operasional yang jelas.",
        en: "Align every technical decision with business priorities so technology investments produce tangible operational value.",
      },
      {
        id: "Menghadirkan kolaborasi transparan dari tahap eksplorasi hingga evolusi pasca-peluncuran.",
        en: "Deliver transparent partnership from initial discovery through post-launch evolution and scaling.",
      },
    ],
  },
  philosophy: {
    label: { id: "FILOSOFI PERUSAHAAN", en: "COMPANY PHILOSOPHY" },
    title: {
      id: "Purposeful Engineering over Hype.",
      en: "Purposeful Engineering over Hype.",
    },
    body: {
      id: "Tren teknologi datang dan pergi. Di Vinlabs, pemilihan arsitektur, bahasa pemrograman, maupun otomatisasi AI selalu berangkat dari akar persoalan bisnis—bukan sekadar mengikuti jargon industri.",
      en: "Technology trends shift rapidly. At Vinlabs, every architectural choice—from core frameworks to AI automation—starts with the underlying business problem rather than industry hype.",
    },
  },
  principles: [
    {
      code: "P-01",
      title: { id: "Arsitektur Berjangka Panjang", en: "Longevity by Architecture" },
      description: {
        id: "Kode yang terstruktur, terdokumentasi, dan modular agar tim internal maupun mitra dapat mengembangkannya tanpa hambatan teknis.",
        en: "Modular, documented, and maintainable foundations so your systems remain adaptable as business requirements evolve.",
      },
    },
    {
      code: "P-02",
      title: { id: "Keamanan Sejak Rancangan Awal", en: "Security by Design" },
      description: {
        id: "Validasi ketat, pemisahan kewenangan, pengelolaan kredensial yang aman, serta kesiapan audit menjadi bagian standar sejak hari pertama.",
        en: "Strict input validation, least-privilege access, secure secrets management, and observability are integrated from day one.",
      },
    },
    {
      code: "P-03",
      title: { id: "Fokus pada Dampak Bisnis", en: "Business-Oriented Execution" },
      description: {
        id: "Setiap fitur dievaluasi berdasarkan efisiensi proses, kejelasan data, dan pengalaman pengguna akhir.",
        en: "Every feature is evaluated against operational clarity, workflow efficiency, and end-user experience.",
      },
    },
    {
      code: "P-04",
      title: { id: "Transparansi & Kemitraan", en: "Transparent Partnership" },
      description: {
        id: "Komunikasi teknis yang jujur mengenai cakupan, risiko, trade-off arsitektur, dan progres pengembangan.",
        en: "Candid engineering communication around scope, trade-offs, risks, and iterative delivery milestones.",
      },
    },
  ],
  whyVinlabs: {
    label: { id: "MENGAPA BERMITRA DENGAN VINLABS", en: "WHY PARTNER WITH VINLABS" },
    points: [
      {
        title: { id: "Pendekatan Engineering-First", en: "Engineering-First Mindset" },
        detail: {
          id: "Kami memperlakukan setiap proyek sebagai produk rekayasa serius dengan standar mutu konsisten, bukan sekadar pekerjaan cepat selesai.",
          en: "We treat every engagement as a disciplined engineering product with clear quality standards, never a rushed template build.",
        },
      },
      {
        title: { id: "Solusi Disesuaikan Konteks", en: "Context-Driven Architecture" },
        detail: {
          id: "Tidak ada sistem yang dipaksakan seragam. Kami memetakan alur kerja unik organisasi Anda sebelum menulis satu baris kode pun.",
          en: "No forced one-size-fits-all tooling. We map your actual operational realities before writing a single line of code.",
        },
      },
      {
        title: { id: "Kesiapan Skala & Integrasi", en: "Built for Scale & Integration" },
        detail: {
          id: "Dirancang agar mudah terhubung dengan sistem eksisting, API pihak ketiga, dan kebutuhan pertumbuhan data di masa depan.",
          en: "Designed to interoperate cleanly with legacy infrastructure, external APIs, and future organizational growth.",
        },
      },
    ],
  },
};

export const FOOTER_COPY = {
  closingStatement: {
    id: "Mari merancang sistem digital yang siap membawa organisasi Anda melangkah lebih jauh.",
    en: "Let’s engineer the digital foundations that carry your organization forward.",
  },
  companyBlurb: {
    id: "Vinlabs Teknologi Indonesia adalah perusahaan teknologi digital dan rekayasa perangkat lunak yang berfokus pada solusi presisi, arsitektur andal, dan inovasi yang relevan dengan kebutuhan bisnis.",
    en: "Vinlabs Teknologi Indonesia is a digital technology and software engineering company focused on precision software, resilient architecture, and purposeful innovation.",
  },
  copyright: {
    id: "Hak cipta dilindungi.",
    en: "All rights reserved.",
  },
};
