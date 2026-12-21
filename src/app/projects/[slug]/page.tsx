import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublicProjectBySlug } from "@/lib/cms";
import { ProjectDetailClient } from "@/components/pages/ProjectDetailClient";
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
  const study = await getPublicProjectBySlug(slug);
  if (!study) {
    return { title: "Proyek Tidak Ditemukan" };
  }

  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, "");
  const title = study.seoTitle || study.title.id || study.title.en;
  const description = study.seoDescription || study.overview.id || study.overview.en;
  const ogImage = toAbsoluteUrl(baseUrl, study.thumbnailUrl);

  return {
    title,
    description,
    keywords: [study.industry.id, ...study.techStack, "Vinslab Teknologi Indonesia", "Software House Surabaya"],
    alternates: { canonical: `/projects/${study.slug}` },
    openGraph: {
      type: "article",
      title,
      description,
      url: `${baseUrl}/projects/${study.slug}`,
      ...(ogImage ? { images: [{ url: ogImage, alt: title }] } : {}),
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = await getPublicProjectBySlug(slug);
  if (!study) notFound();

  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, "");
  const title = study.title.id || study.title.en;
  const description = study.overview.id || study.overview.en;
  const image = toAbsoluteUrl(baseUrl, study.thumbnailUrl);

  const projectJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        name: title,
        description,
        url: `${baseUrl}/projects/${study.slug}`,
        ...(image ? { image } : {}),
        keywords: study.techStack.join(", "),
        creator: {
          "@type": "Organization",
          name: SITE_CONFIG.companyName,
          url: baseUrl,
        },
        inLanguage: "id-ID",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Beranda", item: baseUrl },
          { "@type": "ListItem", position: 2, name: "Portofolio Proyek", item: `${baseUrl}/projects` },
          { "@type": "ListItem", position: 3, name: title, item: `${baseUrl}/projects/${study.slug}` },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd) }}
      />
      <ProjectDetailClient study={study} />
    </>
  );
}
