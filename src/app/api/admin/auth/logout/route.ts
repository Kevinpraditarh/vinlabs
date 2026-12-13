import { NextRequest, NextResponse } from "next/server";
import { destroyAdminSession, getAdminSession, getClientIp, logAudit, verifyCsrfOrigin } from "@/lib/auth";

export async function POST(request: NextRequest) {
  if (!verifyCsrfOrigin(request)) {
    return NextResponse.json({ ok: false, error: "Invalid request origin." }, { status: 403 });
  }

  const session = await getAdminSession();
  if (session) {
    await logAudit({
      userId: session.user.id,
      actorEmail: session.user.email,
      action: "LOGOUT",
      entityType: "AdminAuth",
      ipAddress: getClientIp(request),
    });
  }

  await destroyAdminSession();
  return NextResponse.json({ ok: true });
}
