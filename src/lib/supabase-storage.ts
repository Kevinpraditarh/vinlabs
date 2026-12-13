import path from "path";
import { mkdir, unlink, writeFile } from "fs/promises";

function getSupabaseConfig() {
  const url = process.env.SUPABASE_URL?.trim().replace(/\/$/, "");
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  const bucket = process.env.SUPABASE_STORAGE_BUCKET?.trim() || "vinlabs-media";
  return { url, serviceRoleKey, bucket, enabled: Boolean(url && serviceRoleKey) };
}

export async function uploadMediaFile(params: {
  fileName: string;
  bytes: Buffer;
  mimeType: string;
}): Promise<{ url: string; storage: "supabase" | "local" }> {
  const cfg = getSupabaseConfig();

  if (cfg.enabled && cfg.url && cfg.serviceRoleKey) {
    const endpoint = `${cfg.url}/storage/v1/object/${cfg.bucket}/${params.fileName}`;
    const res = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${cfg.serviceRoleKey}`,
        apikey: cfg.serviceRoleKey,
        "Content-Type": params.mimeType,
        "x-upsert": "true",
      },
      body: new Uint8Array(params.bytes),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      throw new Error(`Supabase Storage upload failed (${res.status}): ${errText}`);
    }

    const publicUrl = `${cfg.url}/storage/v1/object/public/${cfg.bucket}/${params.fileName}`;
    return { url: publicUrl, storage: "supabase" };
  }

  // On Netlify / serverless read-only environments, require Supabase Storage config
  if (process.env.NETLIFY === "true" || process.env.NODE_ENV === "production") {
    throw new Error(
      "Supabase Storage is not configured. Set SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, and SUPABASE_STORAGE_BUCKET in your environment variables."
    );
  }

  // Local development fallback
  const uploadsDir = path.join(process.cwd(), "public", "uploads");
  await mkdir(uploadsDir, { recursive: true });
  await writeFile(path.join(uploadsDir, params.fileName), params.bytes);
  return { url: `/uploads/${params.fileName}`, storage: "local" };
}

export async function deleteMediaFile(fileName: string, url: string): Promise<void> {
  const safeBase = path.basename(fileName);
  const cfg = getSupabaseConfig();

  if (cfg.enabled && cfg.url && cfg.serviceRoleKey && url.startsWith("http")) {
    const endpoint = `${cfg.url}/storage/v1/object/${cfg.bucket}/${safeBase}`;
    await fetch(endpoint, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${cfg.serviceRoleKey}`,
        apikey: cfg.serviceRoleKey,
      },
    }).catch(() => {});
    return;
  }

  const filePath = path.join(process.cwd(), "public", "uploads", safeBase);
  await unlink(filePath).catch(() => {});
}
