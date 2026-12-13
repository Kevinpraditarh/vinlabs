import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdminApi } from "@/lib/auth";
import { csvEscape } from "@/lib/sanitize";

export async function GET(request: NextRequest) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) {
    return NextResponse.json({ ok: false, error: auth.error }, { status: auth.status });
  }

  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim() || "";
  const status = searchParams.get("status")?.trim() || "";
  const dateFrom = searchParams.get("dateFrom")?.trim() || "";
  const dateTo = searchParams.get("dateTo")?.trim() || "";
  const format = searchParams.get("format")?.trim() || "";
  const page = Math.max(1, Number(searchParams.get("page") || "1"));
  const pageSize = Math.min(50, Math.max(5, Number(searchParams.get("pageSize") || "15")));

  const where: Record<string, unknown> = {};
  if (["NEW", "CONTACTED", "IN_PROGRESS", "COMPLETED", "ARCHIVED"].includes(status)) {
    where.status = status;
  }
  if (q) {
    where.OR = [
      { fullName: { contains: q } },
      { company: { contains: q } },
      { email: { contains: q } },
      { projectCategory: { contains: q } },
      { projectDescription: { contains: q } },
    ];
  }
  if (dateFrom || dateTo) {
    const createdAt: Record<string, Date> = {};
    if (dateFrom) createdAt.gte = new Date(`${dateFrom}T00:00:00.000Z`);
    if (dateTo) createdAt.lte = new Date(`${dateTo}T23:59:59.999Z`);
    where.createdAt = createdAt;
  }

  if (format === "csv") {
    const allItems = await prisma.contactInquiry.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });
    const headers = [
      "ID",
      "Created At",
      "Full Name",
      "Company",
      "Email",
      "WhatsApp",
      "Category",
      "Industry",
      "Budget",
      "Timeline",
      "Status",
      "Read",
      "Description",
      "Internal Notes",
    ];
    const rows = allItems.map((i) =>
      [
        i.id,
        i.createdAt.toISOString(),
        i.fullName,
        i.company,
        i.email,
        i.whatsapp,
        i.projectCategory,
        i.industry,
        i.estimatedBudget || "",
        i.desiredTimeline,
        i.status,
        i.isRead ? "Yes" : "No",
        i.projectDescription,
        i.internalNotes,
      ]
        .map(csvEscape)
        .join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="vinlabs-inquiries-${new Date().toISOString().slice(0, 10)}.csv"`,
      },
    });
  }

  const [total, items] = await Promise.all([
    prisma.contactInquiry.count({ where }),
    prisma.contactInquiry.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
  ]);

  return NextResponse.json({
    ok: true,
    items,
    pagination: {
      page,
      pageSize,
      total,
      totalPages: Math.max(1, Math.ceil(total / pageSize)),
    },
  });
}
