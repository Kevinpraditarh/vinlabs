"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Copy, Search, Trash2, Upload } from "lucide-react";
import { AdminToast, ConfirmDialog } from "@/components/admin/AdminFeedback";

interface MediaRow {
  id: string;
  fileName: string;
  originalName: string;
  url: string;
  mimeType: string;
  sizeBytes: number;
  altText: string;
  createdAt: string;
}

export default function AdminMediaPage() {
  const [items, setItems] = useState<MediaRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [uploading, setUploading] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<MediaRow | null>(null);
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const params = search ? `?q=${encodeURIComponent(search)}` : "";
    const res = await fetch(`/api/admin/media${params}`);
    const data = await res.json().catch(() => ({}));
    if (data.ok) setItems(data.items);
    setLoading(false);
  }, [search]);

  useEffect(() => {
    load();
  }, [load]);

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setToast({ msg: "File exceeds maximum size of 5 MB.", type: "error" });
      e.target.value = "";
      return;
    }

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("altText", file.name);

    const res = await fetch("/api/admin/media", { method: "POST", body: formData });
    const data = await res.json().catch(() => ({}));
    setUploading(false);
    e.target.value = "";

    if (!res.ok || !data.ok) {
      setToast({ msg: data.error || "Upload failed.", type: "error" });
      return;
    }
    setToast({ msg: "Image uploaded to Media Library.", type: "success" });
    load();
  };

  const copyUrl = async (url: string) => {
    await navigator.clipboard.writeText(url);
    setToast({ msg: `Copied: ${url}`, type: "success" });
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    const res = await fetch(`/api/admin/media/${deleteTarget.id}`, { method: "DELETE" });
    if (res.ok) {
      setToast({ msg: "Media asset deleted.", type: "success" });
      setDeleteTarget(null);
      load();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-editorial text-2xl font-semibold text-[#F2F3EE]">Media Library</h1>
          <p className="text-xs text-[#8C9BAA]">Upload validated images (PNG, JPEG, WEBP, GIF, AVIF up to 5 MB) and reuse URLs across CMS content.</p>
        </div>
        <label className="inline-flex cursor-pointer items-center gap-2 bg-[#D7FF64] px-4 py-2.5 text-xs font-semibold text-[#101216]">
          <Upload className="h-4 w-4" />
          <span>{uploading ? "Uploading..." : "Upload Image"}</span>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif,image/avif"
            onChange={handleUpload}
            disabled={uploading}
            className="hidden"
          />
        </label>
      </div>

      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute top-3 left-3 h-4 w-4 text-[#8C9BAA]" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search media by filename..."
          className="w-full border border-white/15 bg-[#14181E] py-2.5 pr-4 pl-9 text-sm text-white placeholder:text-[#8C9BAA]"
        />
      </div>

      {loading ? (
        <div className="py-12 text-center text-sm text-[#8C9BAA]">Loading media assets...</div>
      ) : items.length === 0 ? (
        <div className="border border-dashed border-white/15 bg-[#14181E] py-16 text-center text-sm text-[#8C9BAA]">
          No media assets uploaded yet. Click &ldquo;Upload Image&rdquo; to add your first asset.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <div key={item.id} className="border border-white/10 bg-[#14181E]">
              <div className="flex h-40 items-center justify-center overflow-hidden bg-[#101216] p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.url}
                  alt={item.altText || item.originalName}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div className="p-3.5 text-xs">
                <div className="truncate font-medium text-[#F2F3EE]" title={item.originalName}>
                  {item.originalName}
                </div>
                <div className="mt-1 font-mono text-[0.66rem] text-[#8C9BAA]">
                  {(item.sizeBytes / 1024).toFixed(1)} KB · {item.mimeType.replace("image/", "").toUpperCase()}
                </div>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => copyUrl(item.url)}
                    className="flex flex-1 items-center justify-center gap-1.5 border border-white/15 bg-[#1C2229] py-1.5 text-[#CFD5DB] hover:border-[#D7FF64] hover:text-white"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy URL</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(item)}
                    className="border border-white/15 bg-[#1C2229] px-2.5 py-1.5 text-[#CFD5DB] hover:border-red-400 hover:text-red-300"
                    aria-label="Delete media"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Media Asset"
        description={`Delete "${deleteTarget?.originalName}" from storage and database?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
      <AdminToast message={toast?.msg || null} type={toast?.type} onClose={() => setToast(null)} />
    </div>
  );
}
