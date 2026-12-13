import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminApi } from "@/lib/auth";

export async function GET(request: NextRequest) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) {
    return NextResponse.json({ ok: false, error: auth.error }, { status: auth.status });
  }

  const [
    totalProjects,
    publishedProjects,
    totalInsights,
    publishedInsights,
    totalInquiries,
    unreadInquiries,
    totalServices,
    activeServices,
    totalMedia,
    totalTestimonials,
    totalClients,
    recentInquiries,
    recentAuditLogs,
  ] = await Promise.all([
    prisma.project.count(),
    prisma.project.count({ where: { status: "PUBLISHED" } }),
    prisma.insight.count(),
    prisma.insight.count({ where: { status: "PUBLISHED" } }),
    prisma.contactInquiry.count(),
    prisma.contactInquiry.count({ where: { isRead: false } }),
    prisma.service.count(),
    prisma.service.count({ where: { isActive: true } }),
    prisma.mediaAsset.count(),
    prisma.testimonial.count(),
    prisma.clientPartner.count(),
    prisma.contactInquiry.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      select: {
        id: true,
        fullName: true,
        company: true,
        projectCategory: true,
        status: true,
        isRead: true,
        createdAt: true,
      },
    }),
    prisma.auditLog.findMany({
      orderBy: { createdAt: "desc" },
      take: 8,
      select: {
        id: true,
        actorEmail: true,
        action: true,
        entityType: true,
        entityId: true,
        createdAt: true,
      },
    }),
  ]);

  return NextResponse.json({
    ok: true,
    stats: {
      totalProjects,
      publishedProjects,
      totalInsights,
      publishedInsights,
      totalInquiries,
      unreadInquiries,
      totalServices,
      activeServices,
      totalMedia,
      totalTestimonials,
      totalClients,
    },
    recentInquiries,
    recentAuditLogs,
  });
}
