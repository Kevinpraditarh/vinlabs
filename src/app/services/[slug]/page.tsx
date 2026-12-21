import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getPublicProjects,
  getPublicServiceBySlug,
  getPublicServices,
} from "@/lib/cms";
import { SERVICE_SEO_PROFILES } from "@/data/service-seo";
import { ServiceDetailClient } from "@/components/pages/ServiceDetailClient";
import { SITE_CONFIG } from "@/data/site";

export const revalidate = 300;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getPublicServiceBySlug(slug);
  if (!service) {
    return { title: "Layanan Tidak Ditemukan" };
  }

  const profile = SERVICE_SEO_PROFILES[service.slug];
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, "");
  const title = profile?.seoTitleId || `${service.title.id} — Software House Surabaya`;
  const description = profile?.seoDescriptionId || service.shortDescription.id;

  return {
    title,
    description,
    keywords: profile?.keywords || [
      service.title.id,
      service.title.en,
      "Software House Surabaya",
      "Vinslab Teknologi Indonesia",
    ],
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      type: "website",
      title,
      description,
      url: `${baseUrl}/services/${service.slug}`,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [service, allServices, allProjects] = await Promise.all([
    getPublicServiceBySlug(slug),
    getPublicServices(),
    getPublicProjects(),
  ]);

  if (!service) notFound();

  const seoProfile = SERVICE_SEO_PROFILES[service.slug] || null;
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, "");

  const graphItems: Record<string, unknown>[] = [
    {
      "@type": "Service",
      name: service.title.id || service.title.en,
      alternateName: service.title.en,
      description: seoProfile?.seoDescriptionId || service.shortDescription.id,
      url: `${baseUrl}/services/${service.slug}`,
      serviceType: service.title.en,
      areaServed: [
        { "@type": "City", name: "Surabaya" },
        { "@type": "AdministrativeArea", name: "Jawa Timur" },
        { "@type": "Country", name: "Indonesia" },
      ],
      provider: {
        "@type": "Organization",
        name: SITE_CONFIG.companyName,
        url: baseUrl,
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Beranda", item: baseUrl },
        { "@type": "ListItem", position: 2, name: "Layanan", item: `${baseUrl}/services` },
        {
          "@type": "ListItem",
          position: 3,
          name: service.title.id || service.title.en,
          item: `${baseUrl}/services/${service.slug}`,
        },
      ],
    },
  ];

  if (seoProfile && seoProfile.faqs.length > 0) {
    graphItems.push({
      "@type": "FAQPage",
      mainEntity: seoProfile.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question.id,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer.id,
        },
      })),
    });
  }

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@graph": graphItems,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <ServiceDetailClient
        service={service}
        seoProfile={seoProfile}
        allServices={allServices}
        relatedProjects={allProjects}
      />
    </>
  );
}
