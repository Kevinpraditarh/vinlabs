import type { Metadata } from "next";
import { InsightsIndexClient } from "@/components/pages/InsightsIndexClient";
import { getPublicInsights } from "@/lib/cms";
import { SITE_CONFIG } from "@/data/site";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Jurnal Engineering — Arsitektur Software, Keamanan Web & Integrasi AI",
  description:
    "Catatan teknis dan studi arsitektur perangkat lunak dari tim Vinslab Teknologi Indonesia: optimasi performa web, keamanan aplikasi enterprise, integrasi sistem, dan implementasi AI terapan.",
  keywords: [
    "jurnal engineering software indonesia",
    "artikel arsitektur software enterprise",
    "keamanan aplikasi web dan api",
    "integrasi sistem dan otomasi ai",
    "blog software house surabaya",
  ],
  alternates: { canonical: "/insights" },
  openGraph: {
    title: "Jurnal Engineering & Artikel Teknis | Vinslab Teknologi Indonesia",
    description:
      "Insight mendalam mengenai rekayasa perangkat lunak, keamanan sistem, integrasi API, dan AI terapan dari tim Vinslab.",
    url: `${SITE_CONFIG.siteUrl}/insights`,
  },
};

export default async function InsightsPage() {
  const articles = await getPublicInsights();
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, "");

  const insightsJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        name: "Behind the Build — Jurnal Engineering Vinslab",
        url: `${baseUrl}/insights`,
        publisher: {
          "@type": "Organization",
          name: SITE_CONFIG.companyName,
          url: baseUrl,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Beranda", item: baseUrl },
          { "@type": "ListItem", position: 2, name: "Jurnal Engineering", item: `${baseUrl}/insights` },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(insightsJsonLd) }}
      />
      <InsightsIndexClient articles={articles} />
    </>
  );
}
