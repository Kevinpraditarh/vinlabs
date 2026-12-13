import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getClientIp, logAudit, requireAdminApi } from "@/lib/auth";

const updateSchema = z.object({
  status: z.enum(["NEW", "CONTACTED", "IN_PROGRESS", "COMPLETED", "ARCHIVED"]).optional(),
  isRead: z.boolean().optional(),
  internalNotes: z.string().max(5000).optional(),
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
  const existing = await prisma.contactInquiry.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ ok: false, error: "Inquiry not found." }, { status: 404 });
  }

  const body = await request.json().catch(() => null);
  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Invalid inquiry update." }, { status: 400 });
  }

  const updated = await prisma.contactInquiry.update({
    where: { id },
    data: parsed.data,
  });

  await logAudit({
    userId: auth.user.id,
    actorEmail: auth.user.email,
    action: "INQUIRY_UPDATED",
    entityType: "ContactInquiry",
    entityId: id,
    details: { status: updated.status, isRead: updated.isRead },
    ipAddress: getClientIp(request),
  });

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
  const existing = await prisma.contactInquiry.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ ok: false, error: "Inquiry not found." }, { status: 404 });
  }

  await prisma.contactInquiry.delete({ where: { id } });
  await logAudit({
    userId: auth.user.id,
    actorEmail: auth.user.email,
    action: "INQUIRY_DELETED",
    entityType: "ContactInquiry",
    entityId: id,
    details: { company: existing.company, email: existing.email },
    ipAddress: getClientIp(request),
  });

  return NextResponse.json({ ok: true });
}
