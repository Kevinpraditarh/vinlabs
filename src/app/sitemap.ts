import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/data/site";
import { getPublicInsights, getPublicProjects, getPublicServices } from "@/lib/cms";

export const revalidate = 300;

function toAbsoluteUrl(baseUrl: string, path: string | null): string | undefined {
  if (!path) return undefined;
  if (/^https?:\/\//i.test(path)) return path;
  return `${baseUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, "");
  const now = new Date();
  const [services, projects, insights] = await Promise.all([
    getPublicServices(),
    getPublicProjects(),
    getPublicInsights(),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
      images: [`${baseUrl}/brand/gbp/02-vinslab-cover-banner.png`],
    },
    {
      url: `${baseUrl}/services`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/estimator`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/projects`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/insights`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = services.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const caseStudyRoutes: MetadataRoute.Sitemap = projects.map((study) => {
    const img = toAbsoluteUrl(baseUrl, study.thumbnailUrl);
    return {
      url: `${baseUrl}/projects/${study.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
      ...(img ? { images: [img] } : {}),
    };
  });

  const journalRoutes: MetadataRoute.Sitemap = insights.map((article) => {
    const img = toAbsoluteUrl(baseUrl, article.coverImageUrl);
    return {
      url: `${baseUrl}/insights/${article.slug}`,
      lastModified: article.publishedAt ? new Date(article.publishedAt) : now,
      changeFrequency: "monthly",
      priority: 0.8,
      ...(img ? { images: [img] } : {}),
    };
  });

  return [...staticRoutes, ...serviceRoutes, ...caseStudyRoutes, ...journalRoutes];
}
