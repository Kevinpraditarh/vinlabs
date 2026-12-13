import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getClientIp, logAudit, requireAdminApi } from "@/lib/auth";
import { deleteMediaFile } from "@/lib/supabase-storage";

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) {
    return NextResponse.json({ ok: false, error: auth.error }, { status: auth.status });
  }

  const { id } = await params;
  const existing = await prisma.mediaAsset.findUnique({ where: { id } });
  if (!existing) {
    return NextResponse.json({ ok: false, error: "Media asset not found." }, { status: 404 });
  }

  await deleteMediaFile(existing.fileName, existing.url);
  await prisma.mediaAsset.delete({ where: { id } });

  await logAudit({
    userId: auth.user.id,
    actorEmail: auth.user.email,
    action: "MEDIA_DELETED",
    entityType: "MediaAsset",
    entityId: id,
    details: { fileName: existing.fileName },
    ipAddress: getClientIp(request),
  });

  return NextResponse.json({ ok: true });
}
