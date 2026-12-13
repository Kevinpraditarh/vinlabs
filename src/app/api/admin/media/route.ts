import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getClientIp, logAudit, requireAdminApi } from "@/lib/auth";
import { uploadMediaFile } from "@/lib/supabase-storage";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB
const ALLOWED_MIME_TYPES: Record<string, string> = {
  "image/png": ".png",
  "image/jpeg": ".jpg",
  "image/webp": ".webp",
  "image/gif": ".gif",
  "image/avif": ".avif",
};

function hasValidImageSignature(buf: Buffer, mime: string): boolean {
  if (buf.length < 12) return false;
  if (mime === "image/png") {
    return buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
  }
  if (mime === "image/jpeg") {
    return buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  }
  if (mime === "image/gif") {
    return buf.subarray(0, 4).toString("ascii") === "GIF8";
  }
  if (mime === "image/webp") {
    return (
      buf.subarray(0, 4).toString("ascii") === "RIFF" &&
      buf.subarray(8, 12).toString("ascii") === "WEBP"
    );
  }
  if (mime === "image/avif") {
    return buf.subarray(4, 8).toString("ascii") === "ftyp";
  }
  return false;
}

export async function GET(request: NextRequest) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) {
    return NextResponse.json({ ok: false, error: auth.error }, { status: auth.status });
  }

  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q")?.trim() || "";

  const where = q
    ? {
        OR: [
          { originalName: { contains: q } },
          { altText: { contains: q } },
          { fileName: { contains: q } },
        ],
      }
    : {};

  const items = await prisma.mediaAsset.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ ok: true, items });
}

export async function POST(request: NextRequest) {
  const auth = await requireAdminApi(request);
  if ("error" in auth) {
    return NextResponse.json({ ok: false, error: auth.error }, { status: auth.status });
  }

  const formData = await request.formData().catch(() => null);
  if (!formData) {
    return NextResponse.json({ ok: false, error: "Invalid multipart form data." }, { status: 400 });
  }

  const file = formData.get("file");
  const altText = String(formData.get("altText") || "").trim().slice(0, 200);

  if (!(file instanceof File)) {
    return NextResponse.json({ ok: false, error: "No image file provided." }, { status: 400 });
  }

  const ext = ALLOWED_MIME_TYPES[file.type];
  if (!ext) {
    return NextResponse.json(
      { ok: false, error: "Unsupported file type. Allowed: PNG, JPEG, WEBP, GIF, AVIF." },
      { status: 400 }
    );
  }

  if (file.size <= 0 || file.size > MAX_FILE_SIZE) {
    return NextResponse.json(
      { ok: false, error: "File size must be between 1 byte and 5 MB." },
      { status: 400 }
    );
  }

  const bytes = Buffer.from(await file.arrayBuffer());
  if (!hasValidImageSignature(bytes, file.type)) {
    return NextResponse.json(
      { ok: false, error: "File contents do not match the declared image format." },
      { status: 400 }
    );
  }

  const safeFileName = `${Date.now()}-${crypto.randomBytes(8).toString("hex")}${ext}`;
  let uploaded: { url: string; storage: "supabase" | "local" };
  try {
    uploaded = await uploadMediaFile({
      fileName: safeFileName,
      bytes,
      mimeType: file.type,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to store uploaded file.";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }

  const url = uploaded.url;
  const created = await prisma.mediaAsset.create({
    data: {
      fileName: safeFileName,
      originalName: file.name.slice(0, 180),
      url,
      mimeType: file.type,
      sizeBytes: file.size,
      altText,
      uploadedById: auth.user.id,
    },
  });

  await logAudit({
    userId: auth.user.id,
    actorEmail: auth.user.email,
    action: "MEDIA_UPLOADED",
    entityType: "MediaAsset",
    entityId: created.id,
    details: { fileName: safeFileName, sizeBytes: file.size, mimeType: file.type },
    ipAddress: getClientIp(request),
  });

  return NextResponse.json({ ok: true, item: created }, { status: 201 });
}
