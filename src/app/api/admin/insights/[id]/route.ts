import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getClientIp, logAudit, requireAdminApi } from "@/lib/auth";
import { sanitizeHtml, slugify } from "@/lib/sanitize";

const updateSchema = z.object({
  titleId: z.string().trim().min(3).optional(),
  titleEn: z.string().trim().min(3).optional(),
  slug: z.string().trim().optional(),
  code: z.string().trim().optional(),
  categoryId: z.string().trim().optional(),
  categoryEn: z.string().trim().optional(),
  subtitleId: z.string().trim().optional(),
  subtitleEn: z.string().trim().optional(),
  contentHtml: z.string().optional(),
  contentEnHtml: z.string().nullable().optional(),
  coverImageUrl: z.string().trim().nullable().optional(),
  authorName: z.string().trim().optional(),
  authorRole: z.string().trim().optional(),
  tags: z.array(z.string()).optional(),
  readingTimeMinutes: z.number().int().min(1).max(60).optional(),
  status: z.enum(["DRAFT", "PUBLISHED"]).optional(),
  seoTitle: z.string().trim().nullable().optional(),
  seoDescription: z.string().trim().nullable().optional(),
  publishedAt: z.string().nullable().optional(),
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
  const existing = await prisma.insight.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ ok: false, error: "Article not found." }, { status: 404 });
  }

  const body = await request.json().catch(() => null);
  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.errors[0]?.message || "Invalid update." },
      { status: 400 }
    );
  }

  const d = parsed.data;
  const nextSlug = d.slug ? slugify(d.slug) : existing.slug;

  const updated = await prisma.insight.update({
    where: { id },
    data: {
      slug: nextSlug,
      code: d.code ?? existing.code,
      categoryId: d.categoryId ?? existing.categoryId,
      categoryEn: d.categoryEn ?? existing.categoryEn,
      titleId: d.titleId ?? existing.titleId,
      titleEn: d.titleEn ?? existing.titleEn,
      subtitleId: d.subtitleId ?? existing.subtitleId,
      subtitleEn: d.subtitleEn ?? existing.subtitleEn,
      contentHtml: d.contentHtml !== undefined ? sanitizeHtml(d.contentHtml) : existing.contentHtml,
      contentEnHtml:
        d.contentEnHtml !== undefined
          ? d.contentEnHtml
            ? sanitizeHtml(d.contentEnHtml)
            : null
          : existing.contentEnHtml,
      coverImageUrl: d.coverImageUrl !== undefined ? d.coverImageUrl : existing.coverImageUrl,
      authorName: d.authorName ?? existing.authorName,
      authorRole: d.authorRole ?? existing.authorRole,
      tags: d.tags ? JSON.stringify(d.tags) : existing.tags,
      readingTimeMinutes: d.readingTimeMinutes ?? existing.readingTimeMinutes,
      status: d.status ?? existing.status,
      seoTitle: d.seoTitle !== undefined ? d.seoTitle : existing.seoTitle,
      seoDescription: d.seoDescription !== undefined ? d.seoDescription : existing.seoDescription,
      publishedAt: d.publishedAt
        ? new Date(d.publishedAt)
        : d.status === "PUBLISHED" && !existing.publishedAt
        ? new Date()
        : existing.publishedAt,
    },
  });

  await logAudit({
    userId: auth.user.id,
    actorEmail: auth.user.email,
    action: "INSIGHT_UPDATED",
    entityType: "Insight",
    entityId: updated.id,
    details: { slug: updated.slug, status: updated.status },
    ipAddress: getClientIp(request),
  });

  revalidatePath("/");
  revalidatePath("/insights");
  revalidatePath(`/insights/${updated.slug}`);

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
  const existing = await prisma.insight.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ ok: false, error: "Article not found." }, { status: 404 });
  }

  await prisma.insight.delete({ where: { id } });
  await logAudit({
    userId: auth.user.id,
    actorEmail: auth.user.email,
    action: "INSIGHT_DELETED",
    entityType: "Insight",
    entityId: id,
    details: { slug: existing.slug },
    ipAddress: getClientIp(request),
  });

  revalidatePath("/");
  revalidatePath("/insights");
  return NextResponse.json({ ok: true });
}
