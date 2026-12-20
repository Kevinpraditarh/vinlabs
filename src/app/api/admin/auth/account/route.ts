import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getClientIp, logAudit, requireAdminApi } from "@/lib/auth";

const accountSchema = z
  .object({
    name: z.string().trim().min(2, "Display name must be at least 2 characters.").max(120).optional(),
    email: z.string().trim().email("Please enter a valid email address.").optional(),
    currentPassword: z.string().min(6, "Current password is required to save account changes."),
    newPassword: z.string().optional(),
    confirmPassword: z.string().optional(),
  })
  .refine(
    (data) => {
      if (data.newPassword && data.newPassword.length > 0) {
        return data.newPassword.length >= 10;
      }
      return true;
    },
    { message: "New password must be at least 10 characters.", path: ["newPassword"] }
  )
  .refine(
    (data) => {
      if (data.newPassword && data.newPassword.length > 0) {
        return data.newPassword === data.confirmPassword;
      }
      return true;
    },
    { message: "New password and confirmation do not match.", path: ["confirmPassword"] }
  );

export async function PATCH(request: NextRequest) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) {
    return NextResponse.json({ ok: false, error: auth.error }, { status: auth.status });
  }

  const body = await request.json().catch(() => null);
  const parsed = accountSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.errors[0]?.message || "Invalid account input." },
      { status: 400 }
    );
  }

  const admin = await prisma.adminUser.findUnique({ where: { id: auth.user.id } });
  if (!admin || !admin.isActive) {
    return NextResponse.json({ ok: false, error: "Administrator account not found." }, { status: 404 });
  }

  const validCurrent = await bcrypt.compare(parsed.data.currentPassword, admin.passwordHash);
  if (!validCurrent) {
    await logAudit({
      userId: admin.id,
      actorEmail: admin.email,
      action: "ADMIN_ACCOUNT_UPDATE_FAILED",
      entityType: "AdminUser",
      entityId: admin.id,
      details: { reason: "Incorrect current password" },
      ipAddress: getClientIp(request),
    });
    return NextResponse.json(
      { ok: false, error: "Current password is incorrect." },
      { status: 401 }
    );
  }

  const nextEmail = parsed.data.email ? parsed.data.email.toLowerCase() : admin.email;
  if (nextEmail !== admin.email) {
    const emailTaken = await prisma.adminUser.findUnique({ where: { email: nextEmail } });
    if (emailTaken) {
      return NextResponse.json(
        { ok: false, error: "That email address is already in use by another administrator." },
        { status: 409 }
      );
    }
  }

  const updateData: {
    name?: string;
    email?: string;
    passwordHash?: string;
  } = {};

  if (parsed.data.name && parsed.data.name !== admin.name) {
    updateData.name = parsed.data.name;
  }
  if (nextEmail !== admin.email) {
    updateData.email = nextEmail;
  }

  const changingPassword = Boolean(parsed.data.newPassword && parsed.data.newPassword.length > 0);
  if (changingPassword && parsed.data.newPassword) {
    updateData.passwordHash = await bcrypt.hash(parsed.data.newPassword, 12);
  }

  if (Object.keys(updateData).length === 0) {
    return NextResponse.json(
      { ok: false, error: "No changes detected to save." },
      { status: 400 }
    );
  }

  const updated = await prisma.adminUser.update({
    where: { id: admin.id },
    data: updateData,
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
    },
  });

  // Invalidate all other active sessions when password is changed
  if (changingPassword) {
    await prisma.adminSession.deleteMany({
      where: {
        userId: admin.id,
        NOT: { id: auth.session.id },
      },
    });
  }

  await logAudit({
    userId: updated.id,
    actorEmail: updated.email,
    action: changingPassword ? "ADMIN_PASSWORD_CHANGED" : "ADMIN_ACCOUNT_UPDATED",
    entityType: "AdminUser",
    entityId: updated.id,
    details: {
      emailChanged: nextEmail !== admin.email,
      passwordChanged: changingPassword,
    },
    ipAddress: getClientIp(request),
  });

  return NextResponse.json({
    ok: true,
    user: updated,
    message: changingPassword
      ? "Administrator credentials & password updated successfully."
      : "Administrator profile updated successfully.",
  });
}
