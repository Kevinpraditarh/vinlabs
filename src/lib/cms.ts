import { prisma } from "@/lib/prisma";
import { safeJsonParse } from "@/lib/sanitize";
import type { LocalizedText, ServiceItem } from "@/types/content";

export interface PublicSiteSettings {
  companyName: string;
  brandName: string;
  tagline: string;
  descriptionId: string;
  descriptionEn: string;
  logoUrl: string | null;
  faviconUrl: string | null;
  contactEmail: string;
  whatsappNumber: string;
  officeAddressId: string;
  officeAddressEn: string;
  businessHoursId: string;
  businessHoursEn: string;
  linkedinUrl: string;
  githubUrl: string;
  instagramUrl: string;
  seoTitleDefault: string;
  seoDescriptionDefault: string;
  ogImageUrl: string | null;
}

export interface PublicProjectItem {
  id: string;
  slug: string;
  code: string;
  isSampleTemplate: boolean;
  title: LocalizedText;
  industry: LocalizedText;
  engagementType: LocalizedText;
  overview: LocalizedText;
  challenge: LocalizedText;
  solutionApproach: LocalizedText;
  techStack: string[];
  implementationProcess: {
    stage: string;
    title: LocalizedText;
    detail: LocalizedText;
  }[];
  expectedOutcomes: LocalizedText[];
  architectureHighlights: LocalizedText[];
  thumbnailUrl: string | null;
  galleryImages: string[];
  visualAccent: "grid" | "nodes" | "layers";
  seoTitle: string | null;
  seoDescription: string | null;
}

export interface PublicInsightItem {
  id: string;
  slug: string;
  code: string;
  category: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  contentHtml: string;
  contentEnHtml: string | null;
  coverImageUrl: string | null;
  authorName: string;
  authorRole: string;
  tags: string[];
  keyTakeaways: LocalizedText[];
  readingTimeMinutes: number;
  publishedAt: string | null;
  seoTitle: string | null;
  seoDescription: string | null;
}

export interface PublicTestimonialItem {
  id: string;
  clientName: string;
  position: string;
  company: string;
  quote: LocalizedText;
  photoUrl: string | null;
}

export interface PublicClientItem {
  id: string;
  companyName: string;
  logoUrl: string | null;
  websiteUrl: string | null;
}

export async function getPublicSiteSettings(): Promise<PublicSiteSettings> {
  const row = await prisma.siteSetting.findUnique({ where: { id: "default" } });
  if (row) return row;
  return {
    companyName: "Vinslab Teknologi Indonesia",
    brandName: "Vinslab",
    tagline: "Engineering Possibilities. Building What’s Next.",
    descriptionId:
      "Vinslab Teknologi Indonesia adalah perusahaan teknologi digital dan rekayasa perangkat lunak.",
    descriptionEn:
      "Vinslab Teknologi Indonesia is a digital technology and software engineering company.",
    logoUrl: null,
    faviconUrl: null,
    contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@VINSLAB.MY.ID",
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
    officeAddressId: "[Editable: Alamat Kantor Resmi Vinslab Teknologi Indonesia]",
    officeAddressEn: "[Editable: Official Office Address of Vinslab Teknologi Indonesia]",
    businessHoursId: "[Editable: Jam Operasional — mis. Senin–Jumat, 09.00–18.00 WIB]",
    businessHoursEn: "[Editable: Business Hours — e.g., Monday–Friday, 09:00–18:00 WIB]",
    linkedinUrl: "https://linkedin.com",
    githubUrl: "https://github.com",
    instagramUrl: "https://instagram.com",
    seoTitleDefault:
      "Vinslab Teknologi Indonesia — Engineering Possibilities. Building What’s Next.",
    seoDescriptionDefault:
      "Vinslab Teknologi Indonesia (vinslab.my.id) — Digital technology & software engineering.",
    ogImageUrl: null,
  };
}

export async function getPublicServices(): Promise<ServiceItem[]> {
  const rows = await prisma.service.findMany({
    where: { isActive: true },
    orderBy: [{ displayOrder: "asc" }, { createdAt: "asc" }],
  });

  return rows.map((r) => ({
    id: r.id,
    code: r.code,
    slug: r.slug,
    title: { id: r.titleId, en: r.titleEn },
    shortDescription: { id: r.shortDescriptionId, en: r.shortDescriptionEn },
    problemsSolved: safeJsonParse<LocalizedText[]>(r.problemsSolved, []),
    capabilities: safeJsonParse<LocalizedText[]>(r.capabilities, []),
    ctaLabel: { id: r.ctaLabelId, en: r.ctaLabelEn },
    visualType: (r.visualType as ServiceItem["visualType"]) || "custom-software",
    universeNodeId: r.universeNodeId,
  }));
}

export async function getPublicServiceBySlug(slug: string): Promise<ServiceItem | null> {
  const r = await prisma.service.findFirst({
    where: { slug, isActive: true },
  });
  if (!r) return null;
  return {
    id: r.id,
    code: r.code,
    slug: r.slug,
    title: { id: r.titleId, en: r.titleEn },
    shortDescription: { id: r.shortDescriptionId, en: r.shortDescriptionEn },
    problemsSolved: safeJsonParse<LocalizedText[]>(r.problemsSolved, []),
    capabilities: safeJsonParse<LocalizedText[]>(r.capabilities, []),
    ctaLabel: { id: r.ctaLabelId, en: r.ctaLabelEn },
    visualType: (r.visualType as ServiceItem["visualType"]) || "custom-software",
    universeNodeId: r.universeNodeId,
  };
}

function mapProject(r: {
  id: string;
  slug: string;
  code: string;
  isSampleTemplate: boolean;
  titleId: string;
  titleEn: string;
  industryId: string;
  industryEn: string;
  engagementTypeId: string;
  engagementTypeEn: string;
  overviewId: string;
  overviewEn: string;
  challengeId: string;
  challengeEn: string;
  solutionApproachId: string;
  solutionApproachEn: string;
  techStack: string;
  implementationProcess: string;
  expectedOutcomes: string;
  architectureHighlights: string;
  thumbnailUrl: string | null;
  galleryImages: string;
  visualAccent: string;
  seoTitle: string | null;
  seoDescription: string | null;
}): PublicProjectItem {
  return {
    id: r.id,
    slug: r.slug,
    code: r.code,
    isSampleTemplate: r.isSampleTemplate,
    title: { id: r.titleId, en: r.titleEn },
    industry: { id: r.industryId, en: r.industryEn },
    engagementType: { id: r.engagementTypeId, en: r.engagementTypeEn },
    overview: { id: r.overviewId, en: r.overviewEn },
    challenge: { id: r.challengeId, en: r.challengeEn },
    solutionApproach: { id: r.solutionApproachId, en: r.solutionApproachEn },
    techStack: safeJsonParse<string[]>(r.techStack, []),
    implementationProcess: safeJsonParse(r.implementationProcess, []),
    expectedOutcomes: safeJsonParse<LocalizedText[]>(r.expectedOutcomes, []),
    architectureHighlights: safeJsonParse<LocalizedText[]>(r.architectureHighlights, []),
    thumbnailUrl: r.thumbnailUrl,
    galleryImages: safeJsonParse<string[]>(r.galleryImages, []),
    visualAccent: (["grid", "nodes", "layers"].includes(r.visualAccent)
      ? r.visualAccent
      : "grid") as "grid" | "nodes" | "layers",
    seoTitle: r.seoTitle,
    seoDescription: r.seoDescription,
  };
}

export async function getPublicProjects(): Promise<PublicProjectItem[]> {
  const rows = await prisma.project.findMany({
    where: { status: "PUBLISHED" },
    orderBy: [{ displayOrder: "asc" }, { createdAt: "desc" }],
  });
  return rows.map(mapProject);
}

export async function getPublicProjectBySlug(slug: string): Promise<PublicProjectItem | null> {
  const row = await prisma.project.findFirst({
    where: { slug, status: "PUBLISHED" },
  });
  return row ? mapProject(row) : null;
}

function mapInsight(r: {
  id: string;
  slug: string;
  code: string;
  categoryId: string;
  categoryEn: string;
  titleId: string;
  titleEn: string;
  subtitleId: string;
  subtitleEn: string;
  contentHtml: string;
  contentEnHtml: string | null;
  coverImageUrl: string | null;
  authorName: string;
  authorRole: string;
  tags: string;
  keyTakeaways: string;
  readingTimeMinutes: number;
  publishedAt: Date | null;
  seoTitle: string | null;
  seoDescription: string | null;
}): PublicInsightItem {
  return {
    id: r.id,
    slug: r.slug,
    code: r.code,
    category: { id: r.categoryId, en: r.categoryEn },
    title: { id: r.titleId, en: r.titleEn },
    subtitle: { id: r.subtitleId, en: r.subtitleEn },
    contentHtml: r.contentHtml,
    contentEnHtml: r.contentEnHtml,
    coverImageUrl: r.coverImageUrl,
    authorName: r.authorName,
    authorRole: r.authorRole,
    tags: safeJsonParse<string[]>(r.tags, []),
    keyTakeaways: safeJsonParse<LocalizedText[]>(r.keyTakeaways, []),
    readingTimeMinutes: r.readingTimeMinutes,
    publishedAt: r.publishedAt ? r.publishedAt.toISOString() : null,
    seoTitle: r.seoTitle,
    seoDescription: r.seoDescription,
  };
}

export async function getPublicInsights(): Promise<PublicInsightItem[]> {
  const rows = await prisma.insight.findMany({
    where: { status: "PUBLISHED" },
    orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
  });
  return rows.map(mapInsight);
}

export async function getPublicInsightBySlug(slug: string): Promise<PublicInsightItem | null> {
  const row = await prisma.insight.findFirst({
    where: { slug, status: "PUBLISHED" },
  });
  return row ? mapInsight(row) : null;
}

export async function getPublicTestimonials(): Promise<PublicTestimonialItem[]> {
  const rows = await prisma.testimonial.findMany({
    where: { isPublished: true },
    orderBy: [{ displayOrder: "asc" }, { createdAt: "desc" }],
  });
  return rows.map((r) => ({
    id: r.id,
    clientName: r.clientName,
    position: r.position,
    company: r.company,
    quote: { id: r.quoteId, en: r.quoteEn },
    photoUrl: r.photoUrl,
  }));
}

export async function getPublicClients(): Promise<PublicClientItem[]> {
  return prisma.clientPartner.findMany({
    where: { isVisible: true },
    orderBy: [{ displayOrder: "asc" }, { createdAt: "desc" }],
    select: {
      id: true,
      companyName: true,
      logoUrl: true,
      websiteUrl: true,
    },
  });
}
