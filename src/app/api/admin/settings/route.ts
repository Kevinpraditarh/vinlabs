import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getClientIp, logAudit, requireAdminApi } from "@/lib/auth";

const settingsSchema = z.object({
  companyName: z.string().trim().min(2).optional(),
  brandName: z.string().trim().min(2).optional(),
  tagline: z.string().trim().min(2).optional(),
  descriptionId: z.string().trim().optional(),
  descriptionEn: z.string().trim().optional(),
  logoUrl: z.string().trim().nullable().optional(),
  faviconUrl: z.string().trim().nullable().optional(),
  contactEmail: z.string().trim().email().optional(),
  whatsappNumber: z.string().trim().optional(),
  officeAddressId: z.string().trim().optional(),
  officeAddressEn: z.string().trim().optional(),
  businessHoursId: z.string().trim().optional(),
  businessHoursEn: z.string().trim().optional(),
  linkedinUrl: z.string().trim().optional(),
  githubUrl: z.string().trim().optional(),
  instagramUrl: z.string().trim().optional(),
  seoTitleDefault: z.string().trim().optional(),
  seoDescriptionDefault: z.string().trim().optional(),
  ogImageUrl: z.string().trim().nullable().optional(),
  promoEnabled: z.boolean().optional(),
  promoBadgeId: z.string().trim().max(80).optional(),
  promoBadgeEn: z.string().trim().max(80).optional(),
  promoTitleId: z.string().trim().max(160).optional(),
  promoTitleEn: z.string().trim().max(160).optional(),
  promoDescriptionId: z.string().trim().max(400).optional(),
  promoDescriptionEn: z.string().trim().max(400).optional(),
  promoCtaLabelId: z.string().trim().max(60).optional(),
  promoCtaLabelEn: z.string().trim().max(60).optional(),
  promoCtaUrl: z.string().trim().max(300).optional(),
  promoImageUrl: z.string().trim().nullable().optional(),
  promoDelaySeconds: z.number().int().min(3).max(60).optional(),
});

export async function GET(request: NextRequest) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) {
    return NextResponse.json({ ok: false, error: auth.error }, { status: auth.status });
  }

  const setting = await prisma.siteSetting.upsert({
    where: { id: "default" },
    update: {},
    create: { id: "default" },
  });

  return NextResponse.json({ ok: true, setting });
}

export async function PATCH(request: NextRequest) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) {
    return NextResponse.json({ ok: false, error: auth.error }, { status: auth.status });
  }

  const body = await request.json().catch(() => null);
  const parsed = settingsSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.errors[0]?.message || "Invalid settings." },
      { status: 400 }
    );
  }

  const updated = await prisma.siteSetting.upsert({
    where: { id: "default" },
    update: parsed.data,
    create: { id: "default", ...parsed.data },
  });

  await logAudit({
    userId: auth.user.id,
    actorEmail: auth.user.email,
    action: "SETTINGS_UPDATED",
    entityType: "SiteSetting",
    entityId: "default",
    ipAddress: getClientIp(request),
  });

  revalidatePath("/", "layout");
  revalidatePath("/api/promo");
  return NextResponse.json({ ok: true, setting: updated });
}
