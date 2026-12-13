import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getClientIp, logAudit, requireAdminApi } from "@/lib/auth";

const updateSchema = z.object({
  companyName: z.string().trim().min(2).optional(),
  logoUrl: z.string().trim().nullable().optional(),
  websiteUrl: z.string().trim().nullable().optional(),
  displayOrder: z.number().int().optional(),
  isVisible: z.boolean().optional(),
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
  const body = await request.json().catch(() => null);
  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Invalid update." }, { status: 400 });
  }
  const updated = await prisma.clientPartner.update({ where: { id }, data: parsed.data });
  await logAudit({
    userId: auth.user.id,
    actorEmail: auth.user.email,
    action: "CLIENT_UPDATED",
    entityType: "ClientPartner",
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
  await prisma.clientPartner.delete({ where: { id } });
  await logAudit({
    userId: auth.user.id,
    actorEmail: auth.user.email,
    action: "CLIENT_DELETED",
    entityType: "ClientPartner",
    entityId: id,
    ipAddress: getClientIp(request),
  });
  revalidatePath("/");
  return NextResponse.json({ ok: true });
}
