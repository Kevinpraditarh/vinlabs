import type { Metadata } from "next";
import { EstimatorClient } from "@/components/pages/EstimatorClient";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Kalkulator Estimasi Biaya Pembuatan Aplikasi & Website (Surabaya & Indonesia)",
  description:
    "Hitung estimasi biaya dan waktu pembuatan website perusahaan, aplikasi mobile Android & iOS (Flutter), HRIS, Mini ERP, dan SIM RS secara transparan & gratis lengkap dengan ringkasan PDF.",
  keywords: [
    "estimasi biaya pembuatan aplikasi",
    "harga pembuatan website perusahaan surabaya",
    "biaya pembuatan aplikasi android ios",
    "kalkulator estimasi biaya software",
    "harga jasa pembuatan simrs hris erp",
    "software house surabaya",
  ],
  alternates: { canonical: "/estimator" },
  openGraph: {
    title: "Kalkulator Estimasi Biaya Pembuatan Aplikasi & Website | Vinslab",
    description:
      "Simulasikan estimasi anggaran dan timeline proyek software Anda (Web, Mobile, SIM RS, HRIS, Mini ERP) secara gratis lengkap dengan ekspor PDF.",
    url: `${SITE_CONFIG.siteUrl}/estimator`,
  },
};

export default function EstimatorPage() {
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, "");

  const estimatorJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "Kalkulator Estimasi Biaya Proyek Digital Vinslab",
        url: `${baseUrl}/estimator`,
        applicationCategory: "BusinessApplication",
        operatingSystem: "All",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "IDR",
        },
        provider: {
          "@type": "Organization",
          name: SITE_CONFIG.companyName,
          url: baseUrl,
        },
        description:
          "Kalkulator interaktif gratis untuk menghitung estimasi biaya dan timeline pembuatan website, aplikasi mobile Android/iOS, HRIS, Mini ERP, dan SIM RS.",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Beranda", item: baseUrl },
          { "@type": "ListItem", position: 2, name: "Kalkulator Estimasi Biaya", item: `${baseUrl}/estimator` },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(estimatorJsonLd) }}
      />
      <EstimatorClient />
    </>
  );
}
