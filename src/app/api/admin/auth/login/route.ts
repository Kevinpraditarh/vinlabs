import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import {
  checkLoginRateLimit,
  clearFailedLogins,
  createAdminSession,
  getClientIp,
  logAudit,
  recordFailedLogin,
  verifyCsrfOrigin,
} from "@/lib/auth";

const loginSchema = z.object({
  email: z.string().trim().email("Valid email is required."),
  password: z.string().min(6, "Password is required."),
});

export async function POST(request: NextRequest) {
  if (!verifyCsrfOrigin(request)) {
    return NextResponse.json({ ok: false, error: "Invalid request origin." }, { status: 403 });
  }

  const ip = getClientIp(request);
  const body = await request.json().catch(() => null);
  const parsed = loginSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.errors[0]?.message || "Invalid credentials." },
      { status: 400 }
    );
  }

  const email = parsed.data.email.toLowerCase();
  const rateKey = `${ip}:${email}`;
  const rate = checkLoginRateLimit(rateKey);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: `Too many login attempts. Please retry in ${Math.ceil(rate.retryAfterSec / 60)} minute(s).`,
      },
      { status: 429 }
    );
  }

  const user = await prisma.adminUser.findUnique({ where: { email } });
  const passwordValid = user && user.isActive
    ? await bcrypt.compare(parsed.data.password, user.passwordHash)
    : false;

  if (!user || !passwordValid) {
    recordFailedLogin(rateKey);
    await logAudit({
      userId: user?.id ?? null,
      actorEmail: email,
      action: "LOGIN_FAILED",
      entityType: "AdminAuth",
      details: { reason: "Invalid credentials or inactive account" },
      ipAddress: ip,
    });
    return NextResponse.json(
      { ok: false, error: "Invalid email or password." },
      { status: 401 }
    );
  }

  clearFailedLogins(rateKey);
  await createAdminSession(user.id, request);
  await prisma.adminUser.update({
    where: { id: user.id },
    data: { lastLoginAt: new Date() },
  });

  await logAudit({
    userId: user.id,
    actorEmail: user.email,
    action: "LOGIN_SUCCESS",
    entityType: "AdminAuth",
    ipAddress: ip,
  });

  return NextResponse.json({
    ok: true,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    },
  });
}
