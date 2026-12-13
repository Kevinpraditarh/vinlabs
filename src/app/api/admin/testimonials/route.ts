import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getClientIp, logAudit, requireAdminApi } from "@/lib/auth";

const testimonialSchema = z.object({
  clientName: z.string().trim().min(2),
  position: z.string().trim().min(2),
  company: z.string().trim().min(2),
  quoteId: z.string().trim().min(10),
  quoteEn: z.string().trim().min(10),
  photoUrl: z.string().trim().nullable().optional(),
  isPublished: z.boolean().optional(),
  displayOrder: z.number().int().optional(),
});

export async function GET(request: NextRequest) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) {
    return NextResponse.json({ ok: false, error: auth.error }, { status: auth.status });
  }
  const items = await prisma.testimonial.findMany({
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
  const parsed = testimonialSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.errors[0]?.message || "Invalid testimonial data." },
      { status: 400 }
    );
  }
  const d = parsed.data;
  const created = await prisma.testimonial.create({
    data: {
      clientName: d.clientName,
      position: d.position,
      company: d.company,
      quoteId: d.quoteId,
      quoteEn: d.quoteEn,
      photoUrl: d.photoUrl || null,
      isPublished: d.isPublished ?? false,
      displayOrder: d.displayOrder ?? 0,
    },
  });
  await logAudit({
    userId: auth.user.id,
    actorEmail: auth.user.email,
    action: "TESTIMONIAL_CREATED",
    entityType: "Testimonial",
    entityId: created.id,
    details: { company: created.company },
    ipAddress: getClientIp(request),
  });
  revalidatePath("/");
  return NextResponse.json({ ok: true, item: created }, { status: 201 });
}
