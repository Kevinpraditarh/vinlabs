import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublicProjectBySlug } from "@/lib/cms";
import { ProjectDetailClient } from "@/components/pages/ProjectDetailClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = await getPublicProjectBySlug(slug);
  if (!study) {
    return { title: "Case Study Not Found" };
  }
  return {
    title: study.seoTitle || study.title.en,
    description: study.seoDescription || study.overview.en,
    alternates: { canonical: `/projects/${study.slug}` },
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

  return <ProjectDetailClient study={study} />;
}
