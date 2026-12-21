import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const revalidate = 60;

export async function GET() {
  try {
    const setting = await prisma.siteSetting.findUnique({
      where: { id: "default" },
      select: {
        promoEnabled: true,
        promoBadgeId: true,
        promoBadgeEn: true,
        promoTitleId: true,
        promoTitleEn: true,
        promoDescriptionId: true,
        promoDescriptionEn: true,
        promoCtaLabelId: true,
        promoCtaLabelEn: true,
        promoCtaUrl: true,
        promoImageUrl: true,
        promoDelaySeconds: true,
        updatedAt: true,
      },
    });

    if (!setting) {
      return NextResponse.json({
        ok: true,
        promo: {
          promoEnabled: true,
          promoBadgeId: "PROMO & ESTIMASI GRATIS",
          promoBadgeEn: "FREE ESTIMATION",
          promoTitleId: "Hitung Estimasi Biaya & Timeline Proyek Anda",
          promoTitleEn: "Estimate Your Project Cost & Timeline",
          promoDescriptionId:
            "Gunakan kalkulator estimasi interaktif Vinslab untuk proyek Web, Mobile, atau Sistem Enterprise — gratis & lengkap dengan ringkasan PDF.",
          promoDescriptionEn:
            "Use Vinslab's interactive estimator for Web, Mobile, or Enterprise systems — free, transparent, and exportable as a PDF brief.",
          promoCtaLabelId: "Coba Estimator Gratis",
          promoCtaLabelEn: "Try Free Estimator",
          promoCtaUrl: "/estimator",
          promoImageUrl: null,
          promoDelaySeconds: 7,
          version: "default",
        },
      });
    }

    return NextResponse.json({
      ok: true,
      promo: {
        ...setting,
        version: setting.updatedAt.toISOString(),
      },
    });
  } catch {
    return NextResponse.json({ ok: false, promo: null }, { status: 200 });
  }
}
