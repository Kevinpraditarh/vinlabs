import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getClientIp, logAudit, requireAdminApi } from "@/lib/auth";
import { slugify } from "@/lib/sanitize";

const projectSchema = z.object({
  titleId: z.string().trim().min(2),
  titleEn: z.string().trim().min(2),
  slug: z.string().trim().optional(),
  code: z.string().trim().optional(),
  industryId: z.string().trim().min(2),
  industryEn: z.string().trim().min(2),
  engagementTypeId: z.string().trim().optional(),
  engagementTypeEn: z.string().trim().optional(),
  overviewId: z.string().trim().min(5),
  overviewEn: z.string().trim().min(5),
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

export async function GET(request: NextRequest) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) {
    return NextResponse.json({ ok: false, error: auth.error }, { status: auth.status });
  }

  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim() || "";
  const status = searchParams.get("status")?.trim() || "";

  const where: Record<string, unknown> = {};
  if (status === "DRAFT" || status === "PUBLISHED") {
    where.status = status;
  }
  if (q) {
    where.OR = [
      { titleId: { contains: q } },
      { titleEn: { contains: q } },
      { slug: { contains: q } },
      { industryEn: { contains: q } },
    ];
  }

  const items = await prisma.project.findMany({
    where,
    orderBy: [{ displayOrder: "asc" }, { createdAt: "desc" }],
  });

  return NextResponse.json({ ok: true, items });
}

export async function POST(request: NextRequest) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) {
    return NextResponse.json({ ok: false, error: auth.error }, { status: auth.status });
  }

  const body = await request.json().catch(() => null);
  const parsed = projectSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.errors[0]?.message || "Invalid project data." },
      { status: 400 }
    );
  }

  const d = parsed.data;
  const finalSlug = slugify(d.slug || d.titleEn);
  if (!finalSlug) {
    return NextResponse.json({ ok: false, error: "Valid slug is required." }, { status: 400 });
  }

  const existing = await prisma.project.findUnique({ where: { slug: finalSlug } });
  if (existing) {
    return NextResponse.json(
      { ok: false, error: "A project with this slug already exists." },
      { status: 409 }
    );
  }

  const status = d.status || "DRAFT";
  const created = await prisma.project.create({
    data: {
      slug: finalSlug,
      code: d.code || "CS-NEW",
      titleId: d.titleId,
      titleEn: d.titleEn,
      industryId: d.industryId,
      industryEn: d.industryEn,
      engagementTypeId: d.engagementTypeId || "Software Engineering",
      engagementTypeEn: d.engagementTypeEn || "Software Engineering",
      overviewId: d.overviewId,
      overviewEn: d.overviewEn,
      challengeId: d.challengeId || "",
      challengeEn: d.challengeEn || "",
      solutionApproachId: d.solutionApproachId || "",
      solutionApproachEn: d.solutionApproachEn || "",
      techStack: JSON.stringify(d.techStack || []),
      thumbnailUrl: d.thumbnailUrl || null,
      galleryImages: JSON.stringify(d.galleryImages || []),
      visualAccent: d.visualAccent || "grid",
      status,
      isSampleTemplate: d.isSampleTemplate ?? false,
      seoTitle: d.seoTitle || d.titleEn,
      seoDescription: d.seoDescription || d.overviewEn,
      displayOrder: d.displayOrder ?? 0,
      publishedAt: status === "PUBLISHED" ? new Date() : null,
    },
  });

  await logAudit({
    userId: auth.user.id,
    actorEmail: auth.user.email,
    action: "PROJECT_CREATED",
    entityType: "Project",
    entityId: created.id,
    details: { slug: created.slug, status: created.status },
    ipAddress: getClientIp(request),
  });

  revalidatePath("/");
  revalidatePath("/projects");

  return NextResponse.json({ ok: true, item: created }, { status: 201 });
}
