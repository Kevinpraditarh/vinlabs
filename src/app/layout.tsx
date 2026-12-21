import type { Metadata, Viewport } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/manrope";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { SITE_CONFIG } from "@/data/site";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#101216" },
    { media: "(prefers-color-scheme: light)", color: "#F2F3EE" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: "Vinslab Teknologi Indonesia — Software House Surabaya & Solusi Aplikasi Custom",
    template: "%s | Vinslab Teknologi Indonesia",
  },
  description:
    "Software house di Surabaya yang melayani jasa pembuatan website perusahaan, aplikasi mobile Android & iOS, custom software, SIM RS, HRIS, Mini ERP, dan otomasi AI untuk seluruh Indonesia.",
  keywords: [
    "Vinslab",
    "Vinslab Teknologi Indonesia",
    "vinslab.my.id",
    "software house surabaya",
    "jasa pembuatan aplikasi surabaya",
    "jasa pembuatan website perusahaan surabaya",
    "jasa pembuatan aplikasi android ios surabaya",
    "jasa custom software surabaya",
    "konsultan it surabaya",
    "jasa pembuatan simrs rumah sakit",
    "integrasi simrs bpjs satusehat",
    "jasa pembuatan sistem hris perusahaan",
    "jasa pembuatan mini erp indonesia",
    "estimasi biaya pembuatan aplikasi",
    "jasa otomasi bisnis ai indonesia",
    "Software Engineering Indonesia",
  ],
  authors: [{ name: "M. Kevin Pradita Ramadhan Hidayat", url: "https://kevinpraditarh.vinslab.my.id" }],
  creator: SITE_CONFIG.companyName,
  publisher: SITE_CONFIG.companyName,
  category: "technology",
  alternates: {
    canonical: "/",
    languages: {
      "id-ID": "/",
      "en-US": "/",
    },
  },
  icons: {
    icon: [{ url: "/icon", sizes: "96x96", type: "image/png" }],
    shortcut: "/icon",
    apple: [{ url: "/apple-icon", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    alternateLocale: ["en_US"],
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.companyName,
    title: "Vinslab Teknologi Indonesia — Software House Surabaya & Solusi Aplikasi Custom",
    description:
      "Jasa pembuatan aplikasi web & mobile, custom software, SIM RS, HRIS, Mini ERP, dan integrasi AI berbasis di Surabaya untuk bisnis di seluruh Indonesia.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vinslab Teknologi Indonesia — Software House Surabaya & Digital Engineering",
    description:
      "Engineering Possibilities. Building What’s Next. Custom software, web & mobile apps, SIM RS, HRIS, Mini ERP, and AI automation.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "q3AxbxNmlPqHj6ZSDrt0GJSTNMJW10IVBCDDntU0uXE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, "");

  const graphJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
        "@id": `${baseUrl}/#organization`,
        name: SITE_CONFIG.companyName,
        alternateName: ["Vinslab", "Vinslab Surabaya", "Vinslab Indonesia"],
        url: baseUrl,
        logo: {
          "@type": "ImageObject",
          url: `${baseUrl}/brand/gbp/01-vinslab-logo-square.png`,
          width: 1080,
          height: 1080,
        },
        image: `${baseUrl}/brand/gbp/02-vinslab-cover-banner.png`,
        email: SITE_CONFIG.contactEmail,
        telephone: "+62-895-6380-40894",
        priceRange: "Rp 5.000.000 - Rp 500.000.000+",
        founder: {
          "@type": "Person",
          name: "M. Kevin Pradita Ramadhan Hidayat",
          url: "https://kevinpraditarh.vinslab.my.id",
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: "Jl. Raya Putat Gede Barat 2 No. 6A",
          addressLocality: "Surabaya",
          addressRegion: "Jawa Timur",
          postalCode: "60189",
          addressCountry: "ID",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: -7.2871700600734375,
          longitude: 112.69729953742764,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "09:00",
            closes: "18:00",
          },
        ],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+62-895-6380-40894",
          contactType: "sales",
          areaServed: "ID",
          availableLanguage: ["Indonesian", "English"],
        },
        areaServed: [
          { "@type": "City", name: "Surabaya" },
          { "@type": "AdministrativeArea", name: "Jawa Timur" },
          { "@type": "Country", name: "Indonesia" },
        ],
        knowsAbout: [
          "Custom Software Development",
          "Web Application Development",
          "Mobile Application Development (Android & iOS)",
          "SIM RS (Sistem Informasi Manajemen Rumah Sakit)",
          "Integrasi BPJS VClaim & SatuSehat Kemenkes",
          "HRIS & Presensi Mobile",
          "Mini ERP & Manajemen Inventaris",
          "AI Business Process Automation",
          "Cloud Infrastructure & Security Hardening",
        ],
        sameAs: [
          "https://github.com/Kevinpraditarh",
          "https://kevinpraditarh.vinslab.my.id",
        ],
        description:
          "Vinslab Teknologi Indonesia adalah software house dan perusahaan rekayasa perangkat lunak berbasis di Surabaya, Jawa Timur, yang melayani pembuatan aplikasi web & mobile, custom software, SIM RS, HRIS, Mini ERP, dan integrasi AI untuk seluruh Indonesia.",
      },
      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
        name: SITE_CONFIG.companyName,
        alternateName: SITE_CONFIG.brandName,
        url: baseUrl,
        publisher: { "@id": `${baseUrl}/#organization` },
        inLanguage: ["id-ID", "en-US"],
      },
      {
        "@type": "ItemList",
        "@id": `${baseUrl}/#navigation`,
        name: "Navigasi Utama Vinslab Teknologi Indonesia",
        itemListElement: [
          {
            "@type": "SiteNavigationElement",
            position: 1,
            name: "Kalkulator Estimasi Biaya Proyek",
            description: "Hitung estimasi biaya & waktu pembuatan aplikasi web, mobile, SIM RS, HRIS, dan ERP secara gratis.",
            url: `${baseUrl}/estimator`,
          },
          {
            "@type": "SiteNavigationElement",
            position: 2,
            name: "Portofolio & Studi Kasus Proyek",
            description: "Daftar proyek nyata Vinslab: SIM RS, Bersamamu Mobile App, evoHRIS, E-SdmMU, BGTech Mini ERP, dan Nadine PTPN I.",
            url: `${baseUrl}/projects`,
          },
          {
            "@type": "SiteNavigationElement",
            position: 3,
            name: "Jurnal Engineering & Artikel Teknis",
            description: "Artikel mendalam tentang arsitektur software, keamanan web, integrasi sistem, dan penerapan AI.",
            url: `${baseUrl}/insights`,
          },
          {
            "@type": "SiteNavigationElement",
            position: 4,
            name: "Layanan & Kapabilitas",
            description: "8 kapabilitas rekayasa digital: Custom Software, Web, Mobile, Enterprise Systems (SIM RS, HRIS, ERP), AI, Cloud, UI/UX, dan IT Consulting.",
            url: `${baseUrl}/services`,
          },
          {
            "@type": "SiteNavigationElement",
            position: 5,
            name: "Konsultasi & Mulai Proyek",
            description: "Hubungi tim Vinslab Teknologi Indonesia di Surabaya untuk konsultasi sistem dan penawaran proyek.",
            url: `${baseUrl}/#contact`,
          },
        ],
      },
    ],
  };

  return (
    <html lang="id" data-theme="dark" suppressHydrationWarning>
      <body className="min-h-screen bg-bg-primary text-fg-primary antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(graphJsonLd) }}
        />
        <AppProvider>
          <SiteChrome>{children}</SiteChrome>
        </AppProvider>
      </body>
    </html>
  );
}
