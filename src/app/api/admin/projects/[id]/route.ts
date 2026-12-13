import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getClientIp, logAudit, requireAdminApi } from "@/lib/auth";
import { slugify } from "@/lib/sanitize";

const updateSchema = z.object({
  titleId: z.string().trim().min(2).optional(),
  titleEn: z.string().trim().min(2).optional(),
  slug: z.string().trim().optional(),
  code: z.string().trim().optional(),
  industryId: z.string().trim().optional(),
  industryEn: z.string().trim().optional(),
  engagementTypeId: z.string().trim().optional(),
  engagementTypeEn: z.string().trim().optional(),
  overviewId: z.string().trim().optional(),
  overviewEn: z.string().trim().optional(),
  challengeId: z.string().trim().optional(),
  challengeEn: z.string().trim().optional(),
  solutionApproachId: z.string().trim().optional(),
  solutionApproachEn: z.string().trim().optional(),
  techStack: z.array(z.string()).optional(),
  thumbnailUrl: z.string().trim().nullable().optional(),
  galleryImages: z.array(z.string()).optional(),
  visualAccent: z.enum(["grid", "nodes", "layers"]).optional(),
  status: z.enum(["DRAFT", "PUBLISHED"]).optional(),
  isSampleTemplate: z.boolean().optional(),
  seoTitle: z.string().trim().nullable().optional(),
  seoDescription: z.string().trim().nullable().optional(),
  displayOrder: z.number().int().optional(),
});

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) {
    return NextResponse.json({ ok: false, error: auth.error }, { status: auth.status });
  }

  const { id } = await params;
  const existing = await prisma.project.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ ok: false, error: "Project not found." }, { status: 404 });
  }

  const body = await request.json().catch(() => null);
  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.errors[0]?.message || "Invalid update data." },
      { status: 400 }
    );
  }

  const d = parsed.data;
  const nextSlug = d.slug ? slugify(d.slug) : existing.slug;
  if (nextSlug !== existing.slug) {
    const conflict = await prisma.project.findUnique({ where: { slug: nextSlug } });
    if (conflict) {
      return NextResponse.json({ ok: false, error: "Slug already in use." }, { status: 409 });
    }
  }

  const updated = await prisma.project.update({
    where: { id },
    data: {
      slug: nextSlug,
      code: d.code ?? existing.code,
      titleId: d.titleId ?? existing.titleId,
      titleEn: d.titleEn ?? existing.titleEn,
      industryId: d.industryId ?? existing.industryId,
      industryEn: d.industryEn ?? existing.industryEn,
      engagementTypeId: d.engagementTypeId ?? existing.engagementTypeId,
      engagementTypeEn: d.engagementTypeEn ?? existing.engagementTypeEn,
      overviewId: d.overviewId ?? existing.overviewId,
      overviewEn: d.overviewEn ?? existing.overviewEn,
      challengeId: d.challengeId ?? existing.challengeId,
      challengeEn: d.challengeEn ?? existing.challengeEn,
      solutionApproachId: d.solutionApproachId ?? existing.solutionApproachId,
      solutionApproachEn: d.solutionApproachEn ?? existing.solutionApproachEn,
      techStack: d.techStack ? JSON.stringify(d.techStack) : existing.techStack,
      thumbnailUrl: d.thumbnailUrl !== undefined ? d.thumbnailUrl : existing.thumbnailUrl,
      galleryImages: d.galleryImages ? JSON.stringify(d.galleryImages) : existing.galleryImages,
      visualAccent: d.visualAccent ?? existing.visualAccent,
      status: d.status ?? existing.status,
      isSampleTemplate: d.isSampleTemplate ?? existing.isSampleTemplate,
      seoTitle: d.seoTitle !== undefined ? d.seoTitle : existing.seoTitle,
      seoDescription: d.seoDescription !== undefined ? d.seoDescription : existing.seoDescription,
      displayOrder: d.displayOrder ?? existing.displayOrder,
      publishedAt:
        d.status === "PUBLISHED" && !existing.publishedAt ? new Date() : existing.publishedAt,
    },
  });

  await logAudit({
    userId: auth.user.id,
    actorEmail: auth.user.email,
    action: "PROJECT_UPDATED",
    entityType: "Project",
    entityId: updated.id,
    details: { slug: updated.slug, status: updated.status },
    ipAddress: getClientIp(request),
  });

  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath(`/projects/${updated.slug}`);

  return NextResponse.json({ ok: true, item: updated });
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) {
    return NextResponse.json({ ok: false, error: auth.error }, { status: auth.status });
  }

  const { id } = await params;
  const existing = await prisma.project.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ ok: false, error: "Project not found." }, { status: 404 });
  }

  await prisma.project.delete({ where: { id } });

  await logAudit({
    userId: auth.user.id,
    actorEmail: auth.user.email,
    action: "PROJECT_DELETED",
    entityType: "Project",
    entityId: id,
    details: { slug: existing.slug },
    ipAddress: getClientIp(request),
  });

  revalidatePath("/");
  revalidatePath("/projects");

  return NextResponse.json({ ok: true });
}
