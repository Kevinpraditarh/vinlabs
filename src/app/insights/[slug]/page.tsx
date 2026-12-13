import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublicInsightBySlug } from "@/lib/cms";
import { InsightDetailClient } from "@/components/pages/InsightDetailClient";
import { SITE_CONFIG } from "@/data/site";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getPublicInsightBySlug(slug);
  if (!article) {
    return { title: "Article Not Found" };
  }
  return {
    title: article.seoTitle || article.title.en,
    description: article.seoDescription || article.subtitle.en,
    alternates: { canonical: `/insights/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.seoTitle || article.title.en,
      description: article.seoDescription || article.subtitle.en,
    },
  };
}

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getPublicInsightBySlug(slug);
  if (!article) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: article.title.en,
    description: article.subtitle.en,
    author: {
      "@type": "Organization",
      name: SITE_CONFIG.companyName,
      url: SITE_CONFIG.siteUrl,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.companyName,
      url: SITE_CONFIG.siteUrl,
    },
    mainEntityOfPage: `${SITE_CONFIG.siteUrl}/insights/${article.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <InsightDetailClient article={article} />
    </>
  );
}
