import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getClientIp, logAudit, requireAdminApi } from "@/lib/auth";

const updateSchema = z.object({
  clientName: z.string().trim().min(2).optional(),
  position: z.string().trim().min(2).optional(),
  company: z.string().trim().min(2).optional(),
  quoteId: z.string().trim().min(10).optional(),
  quoteEn: z.string().trim().min(10).optional(),
  photoUrl: z.string().trim().nullable().optional(),
  isPublished: z.boolean().optional(),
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
  const existing = await prisma.testimonial.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ ok: false, error: "Testimonial not found." }, { status: 404 });
  }
  const body = await request.json().catch(() => null);
  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Invalid update." }, { status: 400 });
  }
  const updated = await prisma.testimonial.update({ where: { id }, data: parsed.data });
  await logAudit({
    userId: auth.user.id,
    actorEmail: auth.user.email,
    action: "TESTIMONIAL_UPDATED",
    entityType: "Testimonial",
    entityId: id,
    ipAddress: getClientIp(request),
  });
  revalidatePath("/");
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
  await prisma.testimonial.delete({ where: { id } });
  await logAudit({
    userId: auth.user.id,
    actorEmail: auth.user.email,
    action: "TESTIMONIAL_DELETED",
    entityType: "Testimonial",
    entityId: id,
    ipAddress: getClientIp(request),
  });
  revalidatePath("/");
  return NextResponse.json({ ok: true });
}
