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
  icon: z.string().trim().optional(),
  visualType: z.string().trim().optional(),
  shortDescriptionId: z.string().trim().optional(),
  shortDescriptionEn: z.string().trim().optional(),
  features: z.array(z.string()).optional(),
  capabilities: z.array(z.object({ id: z.string(), en: z.string() })).optional(),
  problemsSolved: z.array(z.object({ id: z.string(), en: z.string() })).optional(),
  displayOrder: z.number().int().optional(),
  isActive: z.boolean().optional(),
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
  const existing = await prisma.service.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ ok: false, error: "Service not found." }, { status: 404 });
  }

  const body = await request.json().catch(() => null);
  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.errors[0]?.message || "Invalid service update." },
      { status: 400 }
    );
  }

  const d = parsed.data;
  const nextSlug = d.slug ? slugify(d.slug) : existing.slug;
  const nextCaps = d.capabilities
    ? JSON.stringify(d.capabilities)
    : d.features
    ? JSON.stringify(d.features.map((f) => ({ id: f, en: f })))
    : existing.capabilities;

  const updated = await prisma.service.update({
    where: { id },
    data: {
      slug: nextSlug,
      code: d.code ?? existing.code,
      icon: d.icon ?? existing.icon,
      visualType: d.visualType ?? existing.visualType,
      titleId: d.titleId ?? existing.titleId,
      titleEn: d.titleEn ?? existing.titleEn,
      shortDescriptionId: d.shortDescriptionId ?? existing.shortDescriptionId,
      shortDescriptionEn: d.shortDescriptionEn ?? existing.shortDescriptionEn,
      capabilities: nextCaps,
      problemsSolved: d.problemsSolved
        ? JSON.stringify(d.problemsSolved)
        : existing.problemsSolved,
      displayOrder: d.displayOrder ?? existing.displayOrder,
      isActive: d.isActive ?? existing.isActive,
    },
  });

  await logAudit({
    userId: auth.user.id,
    actorEmail: auth.user.email,
    action: "SERVICE_UPDATED",
    entityType: "Service",
    entityId: updated.id,
    details: { slug: updated.slug, isActive: updated.isActive },
    ipAddress: getClientIp(request),
  });

  revalidatePath("/");
  revalidatePath("/services");
  revalidatePath(`/services/${updated.slug}`);
  revalidatePath("/sitemap.xml");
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
  const existing = await prisma.service.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ ok: false, error: "Service not found." }, { status: 404 });
  }

  await prisma.service.delete({ where: { id } });
  await logAudit({
    userId: auth.user.id,
    actorEmail: auth.user.email,
    action: "SERVICE_DELETED",
    entityType: "Service",
    entityId: id,
    details: { slug: existing.slug },
    ipAddress: getClientIp(request),
  });

  revalidatePath("/");
  revalidatePath("/services");
  revalidatePath(`/services/${existing.slug}`);
  revalidatePath("/sitemap.xml");
  return NextResponse.json({ ok: true });
}
