import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getClientIp, logAudit, requireAdminApi } from "@/lib/auth";

const clientSchema = z.object({
  companyName: z.string().trim().min(2),
  logoUrl: z.string().trim().nullable().optional(),
  websiteUrl: z.string().trim().nullable().optional(),
  displayOrder: z.number().int().optional(),
  isVisible: z.boolean().optional(),
});

export async function GET(request: NextRequest) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) {
    return NextResponse.json({ ok: false, error: auth.error }, { status: auth.status });
  }
  const items = await prisma.clientPartner.findMany({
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
  const parsed = clientSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.errors[0]?.message || "Invalid client data." },
      { status: 400 }
    );
  }
  const d = parsed.data;
  const created = await prisma.clientPartner.create({
    data: {
      companyName: d.companyName,
      logoUrl: d.logoUrl || null,
      websiteUrl: d.websiteUrl || null,
      displayOrder: d.displayOrder ?? 0,
      isVisible: d.isVisible ?? false,
    },
  });
  await logAudit({
    userId: auth.user.id,
    actorEmail: auth.user.email,
    action: "CLIENT_CREATED",
    entityType: "ClientPartner",
    entityId: created.id,
    details: { companyName: created.companyName },
    ipAddress: getClientIp(request),
  });
  revalidatePath("/");
  return NextResponse.json({ ok: true, item: created }, { status: 201 });
}
