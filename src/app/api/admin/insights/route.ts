import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getClientIp, logAudit, requireAdminApi } from "@/lib/auth";
import { sanitizeHtml, slugify } from "@/lib/sanitize";

const insightSchema = z.object({
  titleId: z.string().trim().min(3),
  titleEn: z.string().trim().min(3),
  slug: z.string().trim().optional(),
  code: z.string().trim().optional(),
  categoryId: z.string().trim().min(2),
  categoryEn: z.string().trim().min(2),
  subtitleId: z.string().trim().min(5),
  subtitleEn: z.string().trim().min(5),
  contentHtml: z.string().min(10),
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

export async function GET(request: NextRequest) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) {
    return NextResponse.json({ ok: false, error: auth.error }, { status: auth.status });
  }

  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim() || "";
  const status = searchParams.get("status")?.trim() || "";

  const where: Record<string, unknown> = {};
  if (status === "DRAFT" || status === "PUBLISHED") where.status = status;
  if (q) {
    where.OR = [
      { titleId: { contains: q } },
      { titleEn: { contains: q } },
      { categoryEn: { contains: q } },
    ];
  }

  const items = await prisma.insight.findMany({
    where,
    orderBy: [{ publishedAt: "desc" }, { createdAt: "desc" }],
  });
  return NextResponse.json({ ok: true, items });
}

export async function POST(request: NextRequest) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) {
    return NextResponse.json({ ok: false, error: auth.error }, { status: auth.status });
  }

  const body = await request.json().catch(() => null);
  const parsed = insightSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.errors[0]?.message || "Invalid article data." },
      { status: 400 }
    );
  }

  const d = parsed.data;
  const finalSlug = slugify(d.slug || d.titleEn);
  const existing = await prisma.insight.findUnique({ where: { slug: finalSlug } });
  if (existing) {
    return NextResponse.json({ ok: false, error: "Article slug already exists." }, { status: 409 });
  }

  const status = d.status || "DRAFT";
  const created = await prisma.insight.create({
    data: {
      slug: finalSlug,
      code: d.code || "ENG-NEW",
      categoryId: d.categoryId,
      categoryEn: d.categoryEn,
      titleId: d.titleId,
      titleEn: d.titleEn,
      subtitleId: d.subtitleId,
      subtitleEn: d.subtitleEn,
      contentHtml: sanitizeHtml(d.contentHtml),
      contentEnHtml: d.contentEnHtml ? sanitizeHtml(d.contentEnHtml) : null,
      coverImageUrl: d.coverImageUrl || null,
      authorName: d.authorName || auth.user.name,
      authorRole: d.authorRole || "Vinslab Engineering Practice",
      tags: JSON.stringify(d.tags || []),
      readingTimeMinutes: d.readingTimeMinutes || 5,
      status,
      seoTitle: d.seoTitle || d.titleEn,
      seoDescription: d.seoDescription || d.subtitleEn,
      publishedAt: d.publishedAt
        ? new Date(d.publishedAt)
        : status === "PUBLISHED"
        ? new Date()
        : null,
    },
  });

  await logAudit({
    userId: auth.user.id,
    actorEmail: auth.user.email,
    action: "INSIGHT_CREATED",
    entityType: "Insight",
    entityId: created.id,
    details: { slug: created.slug, status: created.status },
    ipAddress: getClientIp(request),
  });

  revalidatePath("/");
  revalidatePath("/insights");
  return NextResponse.json({ ok: true, item: created }, { status: 201 });
}
