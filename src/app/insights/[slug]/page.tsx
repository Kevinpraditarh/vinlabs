import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublicInsightBySlug } from "@/lib/cms";
import { InsightDetailClient } from "@/components/pages/InsightDetailClient";
import { SITE_CONFIG } from "@/data/site";

export const revalidate = 300;

function toAbsoluteUrl(baseUrl: string, path: string | null): string | undefined {
  if (!path) return undefined;
  if (/^https?:\/\//i.test(path)) return path;
  return `${baseUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getPublicInsightBySlug(slug);
  if (!article) {
    return { title: "Artikel Tidak Ditemukan" };
  }

  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, "");
  const title = article.seoTitle || article.title.id || article.title.en;
  const description = article.seoDescription || article.subtitle.id || article.subtitle.en;
  const coverImage = toAbsoluteUrl(baseUrl, article.coverImageUrl || "/images/insights/default-insight.jpg");

  return {
    title,
    description,
    keywords: [...article.tags, article.category.id, "Vinslab Teknologi Indonesia", "Jurnal Engineering"],
    alternates: { canonical: `/insights/${article.slug}` },
    openGraph: {
      type: "article",
      title,
      description,
      url: `${baseUrl}/insights/${article.slug}`,
      ...(article.publishedAt ? { publishedTime: article.publishedAt } : {}),
      ...(coverImage ? { images: [{ url: coverImage, alt: title }] } : {}),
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

  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, "");
  const title = article.title.id || article.title.en;
  const description = article.subtitle.id || article.subtitle.en;
  const coverImage = toAbsoluteUrl(baseUrl, article.coverImageUrl || "/images/insights/default-insight.jpg");

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        headline: title,
        description,
        ...(coverImage ? { image: coverImage } : {}),
        ...(article.publishedAt ? { datePublished: article.publishedAt } : {}),
        keywords: article.tags.join(", "),
        author: {
          "@type": "Person",
          name: article.authorName || "Tim Engineering Vinslab",
        },
        publisher: {
          "@type": "Organization",
          name: SITE_CONFIG.companyName,
          url: baseUrl,
          logo: {
            "@type": "ImageObject",
            url: `${baseUrl}/brand/gbp/01-vinslab-logo-square.png`,
          },
        },
        mainEntityOfPage: `${baseUrl}/insights/${article.slug}`,
        inLanguage: "id-ID",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Beranda", item: baseUrl },
          { "@type": "ListItem", position: 2, name: "Jurnal Engineering", item: `${baseUrl}/insights` },
          { "@type": "ListItem", position: 3, name: title, item: `${baseUrl}/insights/${article.slug}` },
        ],
      },
    ],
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
