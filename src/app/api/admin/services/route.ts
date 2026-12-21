import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getClientIp, logAudit, requireAdminApi } from "@/lib/auth";
import { slugify } from "@/lib/sanitize";

const serviceSchema = z.object({
  titleId: z.string().trim().min(2),
  titleEn: z.string().trim().min(2),
  slug: z.string().trim().optional(),
  code: z.string().trim().optional(),
  icon: z.string().trim().optional(),
  visualType: z.string().trim().optional(),
  shortDescriptionId: z.string().trim().min(5),
  shortDescriptionEn: z.string().trim().min(5),
  features: z.array(z.string()).optional(),
  problemsSolved: z.array(z.object({ id: z.string(), en: z.string() })).optional(),
  capabilities: z.array(z.object({ id: z.string(), en: z.string() })).optional(),
  ctaLabelId: z.string().trim().optional(),
  ctaLabelEn: z.string().trim().optional(),
  displayOrder: z.number().int().optional(),
  isActive: z.boolean().optional(),
});

export async function GET(request: NextRequest) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) {
    return NextResponse.json({ ok: false, error: auth.error }, { status: auth.status });
  }

  const items = await prisma.service.findMany({
    orderBy: [{ displayOrder: "asc" }, { createdAt: "asc" }],
  });
  return NextResponse.json({ ok: true, items });
}

export async function POST(request: NextRequest) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) {
    return NextResponse.json({ ok: false, error: auth.error }, { status: auth.status });
  }

  const body = await request.json().catch(() => null);
  const parsed = serviceSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.errors[0]?.message || "Invalid service data." },
      { status: 400 }
    );
  }

  const d = parsed.data;
  const finalSlug = slugify(d.slug || d.titleEn);
  const existing = await prisma.service.findUnique({ where: { slug: finalSlug } });
  if (existing) {
    return NextResponse.json({ ok: false, error: "Service slug already exists." }, { status: 409 });
  }

  const caps =
    d.capabilities ||
    (d.features || []).map((f) => ({ id: f, en: f }));

  const created = await prisma.service.create({
    data: {
      slug: finalSlug,
      code: d.code || "CAP-NEW",
      icon: d.icon || "Layers",
      visualType: d.visualType || "custom-software",
      titleId: d.titleId,
      titleEn: d.titleEn,
      shortDescriptionId: d.shortDescriptionId,
      shortDescriptionEn: d.shortDescriptionEn,
      problemsSolved: JSON.stringify(d.problemsSolved || []),
      capabilities: JSON.stringify(caps),
      ctaLabelId: d.ctaLabelId || "Diskusikan Kebutuhan",
      ctaLabelEn: d.ctaLabelEn || "Discuss Requirements",
      displayOrder: d.displayOrder ?? 0,
      isActive: d.isActive ?? true,
    },
  });

  await logAudit({
    userId: auth.user.id,
    actorEmail: auth.user.email,
    action: "SERVICE_CREATED",
    entityType: "Service",
    entityId: created.id,
    details: { slug: created.slug },
    ipAddress: getClientIp(request),
  });

  revalidatePath("/");
  revalidatePath("/services");
  revalidatePath("/sitemap.xml");
  return NextResponse.json({ ok: true, item: created }, { status: 201 });
}
