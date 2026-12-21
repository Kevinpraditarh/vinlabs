import type { Metadata } from "next";
import { ServicesIndexClient } from "@/components/pages/ServicesIndexClient";
import { getPublicServices } from "@/lib/cms";
import { SITE_CONFIG } from "@/data/site";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Layanan Software House Surabaya — Web, Mobile, SIM RS, HRIS, Mini ERP & AI",
  description:
    "Daftar lengkap layanan rekayasa perangkat lunak Vinslab Teknologi Indonesia di Surabaya & seluruh Indonesia: Custom Software, Aplikasi Web & Mobile (Android/iOS), SIM RS, HRIS, Mini ERP, AI Automation, dan Cloud.",
  keywords: [
    "layanan software house surabaya",
    "jasa pembuatan aplikasi surabaya",
    "jasa custom software indonesia",
    "jasa pembuatan simrs hris erp",
    "jasa integrasi ai dan cloud",
  ],
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Layanan Software Engineering | Vinslab Teknologi Indonesia",
    description:
      "8 kapabilitas inti rekayasa perangkat lunak untuk bisnis, rumah sakit, distributor, dan perusahaan skala nasional di Indonesia.",
    url: `${SITE_CONFIG.siteUrl}/services`,
  },
};

export default async function ServicesPage() {
  const services = await getPublicServices();
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, "");

  const servicesJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "Layanan Vinslab Teknologi Indonesia",
        url: `${baseUrl}/services`,
        description:
          "Katalog layanan rekayasa perangkat lunak, aplikasi web & mobile, sistem enterprise, dan otomasi AI oleh Vinslab Teknologi Indonesia.",
      },
      {
        "@type": "ItemList",
        itemListElement: services.map((service, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: service.title.id || service.title.en,
          url: `${baseUrl}/services/${service.slug}`,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Beranda", item: baseUrl },
          { "@type": "ListItem", position: 2, name: "Layanan", item: `${baseUrl}/services` },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />
      <ServicesIndexClient services={services} />
    </>
  );
}
