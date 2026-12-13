"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Pencil, Plus, Trash2, X } from "lucide-react";
import { AdminToast, ConfirmDialog } from "@/components/admin/AdminFeedback";
import { RichTextEditor } from "@/components/admin/RichTextEditor";

interface InsightRow {
  id: string;
  slug: string;
  code: string;
  categoryId: string;
  categoryEn: string;
  titleId: string;
  titleEn: string;
  subtitleId: string;
  subtitleEn: string;
  contentHtml: string;
  contentEnHtml: string | null;
  coverImageUrl: string | null;
  authorName: string;
  tags: string;
  readingTimeMinutes: number;
  status: "DRAFT" | "PUBLISHED";
  seoTitle: string | null;
  seoDescription: string | null;
  publishedAt: string | null;
}

const EMPTY_FORM = {
  code: "ENG-04",
  titleId: "",
  titleEn: "",
  slug: "",
  categoryId: "Arsitektur Teknis",
  categoryEn: "Technical Architecture",
  subtitleId: "",
  subtitleEn: "",
  contentHtml: "<p>Write your engineering article here...</p>",
  coverImageUrl: "",
  authorName: "Vinlabs Engineering Practice",
  tagsText: "Architecture, Engineering",
  readingTimeMinutes: 5,
  status: "DRAFT" as "DRAFT" | "PUBLISHED",
  seoTitle: "",
  seoDescription: "",
  publishedAt: "",
};

export default function AdminInsightsPage() {
  const [items, setItems] = useState<InsightRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<InsightRow | null>(null);
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/admin/insights");
    const data = await res.json().catch(() => ({}));
    if (data.ok) setItems(data.items);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const openEdit = (row: InsightRow) => {
    let tags: string[] = [];
    try { tags = JSON.parse(row.tags); } catch { tags = []; }
    setEditingId(row.id);
    setForm({
      code: row.code,
      titleId: row.titleId,
      titleEn: row.titleEn,
      slug: row.slug,
      categoryId: row.categoryId,
      categoryEn: row.categoryEn,
      subtitleId: row.subtitleId,
      subtitleEn: row.subtitleEn,
      contentHtml: row.contentHtml,
      coverImageUrl: row.coverImageUrl || "",
      authorName: row.authorName,
      tagsText: tags.join(", "),
      readingTimeMinutes: row.readingTimeMinutes,
      status: row.status,
      seoTitle: row.seoTitle || "",
      seoDescription: row.seoDescription || "",
      publishedAt: row.publishedAt ? row.publishedAt.slice(0, 10) : "",
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      code: form.code,
      titleId: form.titleId,
      titleEn: form.titleEn,
      slug: form.slug || undefined,
      categoryId: form.categoryId,
      categoryEn: form.categoryEn,
      subtitleId: form.subtitleId,
      subtitleEn: form.subtitleEn,
      contentHtml: form.contentHtml,
      coverImageUrl: form.coverImageUrl.trim() || null,
      authorName: form.authorName,
      tags: form.tagsText.split(",").map((s) => s.trim()).filter(Boolean),
      readingTimeMinutes: Number(form.readingTimeMinutes) || 5,
      status: form.status,
      seoTitle: form.seoTitle.trim() || null,
      seoDescription: form.seoDescription.trim() || null,
      publishedAt: form.publishedAt ? new Date(form.publishedAt).toISOString() : null,
    };

    const url = editingId ? `/api/admin/insights/${editingId}` : "/api/admin/insights";
    const res = await fetch(url, {
      method: editingId ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    setSaving(false);
    if (!res.ok || !data.ok) {
      setToast({ msg: data.error || "Failed to save article.", type: "error" });
      return;
    }
    setModalOpen(false);
    setToast({ msg: editingId ? "Article updated." : "Article created.", type: "success" });
    load();
  };

  const togglePublish = async (row: InsightRow) => {
    const nextStatus = row.status === "PUBLISHED" ? "DRAFT" : "PUBLISHED";
    const res = await fetch(`/api/admin/insights/${row.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
    if (res.ok) {
      setToast({ msg: `Article set to ${nextStatus}.`, type: "success" });
      load();
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    const res = await fetch(`/api/admin/insights/${deleteTarget.id}`, { method: "DELETE" });
    if (res.ok) {
      setToast({ msg: "Article deleted.", type: "success" });
      setDeleteTarget(null);
      load();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-editorial text-2xl font-semibold text-[#F2F3EE]">Behind the Build — Insights</h1>
          <p className="text-xs text-[#8C9BAA]">Author and publish engineering articles with rich text formatting and SEO metadata.</p>
        </div>
        <button
          type="button"
          onClick={() => { setEditingId(null); setForm(EMPTY_FORM); setModalOpen(true); }}
          className="inline-flex items-center gap-2 bg-[#D7FF64] px-4 py-2.5 text-xs font-semibold text-[#101216]"
        >
          <Plus className="h-4 w-4" />
          <span>New Article</span>
        </button>
      </div>

      <div className="overflow-x-auto border border-white/10 bg-[#14181E]">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-white/10 bg-[#1C2229] font-mono text-xs uppercase text-[#8C9BAA]">
            <tr>
              <th className="px-4 py-3">Code</th>
              <th className="px-4 py-3">Article</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {loading ? (
              <tr><td colSpan={5} className="px-4 py-8 text-center text-[#8C9BAA]">Loading articles...</td></tr>
            ) : (
              items.map((row) => (
                <tr key={row.id} className="hover:bg-[#1C2229]/50">
                  <td className="px-4 py-3.5 font-mono text-xs text-[#D7FF64]">{row.code}</td>
                  <td className="px-4 py-3.5">
                    <div className="font-medium text-[#F2F3EE]">{row.titleEn}</div>
                    <div className="font-mono text-[0.7rem] text-[#8C9BAA]">/insights/{row.slug}</div>
                  </td>
                  <td className="px-4 py-3.5 text-xs text-[#CFD5DB]">{row.categoryEn}</td>
                  <td className="px-4 py-3.5">
                    <button
                      type="button"
                      onClick={() => togglePublish(row)}
                      className={`px-2.5 py-1 font-mono text-[0.68rem] font-semibold ${
                        row.status === "PUBLISHED"
                          ? "border border-[#D7FF64]/40 bg-[#D7FF64]/15 text-[#D7FF64]"
                          : "border border-white/15 bg-white/5 text-[#8C9BAA]"
                      }`}
                    >
                      {row.status}
                    </button>
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <div className="inline-flex gap-2">
                      <button type="button" onClick={() => openEdit(row)} className="border border-white/15 p-2 text-[#CFD5DB] hover:border-[#D7FF64]">
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button type="button" onClick={() => setDeleteTarget(row)} className="border border-white/15 p-2 text-[#CFD5DB] hover:border-red-400">
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div className="max-h-[92vh] w-full max-w-4xl overflow-y-auto border border-white/15 bg-[#14181E] p-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h2 className="font-editorial text-xl font-semibold">{editingId ? "Edit Article" : "Create Article"}</h2>
              <button type="button" onClick={() => setModalOpen(false)}><X className="h-5 w-5 text-[#8C9BAA]" /></button>
            </div>
            <form onSubmit={handleSave} className="mt-5 space-y-4 text-sm">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs text-[#8C9BAA]">Title (EN) *</label>
                  <input required value={form.titleEn} onChange={(e) => setForm({ ...form, titleEn: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-xs text-[#8C9BAA]">Title (ID) *</label>
                  <input required value={form.titleId} onChange={(e) => setForm({ ...form, titleId: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-xs text-[#8C9BAA]">Category (EN) *</label>
                  <input required value={form.categoryEn} onChange={(e) => setForm({ ...form, categoryEn: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-xs text-[#8C9BAA]">Category (ID) *</label>
                  <input required value={form.categoryId} onChange={(e) => setForm({ ...form, categoryId: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-xs text-[#8C9BAA]">Subtitle (EN) *</label>
                  <input required value={form.subtitleEn} onChange={(e) => setForm({ ...form, subtitleEn: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-xs text-[#8C9BAA]">Subtitle (ID) *</label>
                  <input required value={form.subtitleId} onChange={(e) => setForm({ ...form, subtitleId: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
                </div>
              </div>

              <RichTextEditor
                label="Article Body (Rich Text — Sanitized on Save)"
                value={form.contentHtml}
                onChange={(html) => setForm({ ...form, contentHtml: html })}
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs text-[#8C9BAA]">Author</label>
                  <input value={form.authorName} onChange={(e) => setForm({ ...form, authorName: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-xs text-[#8C9BAA]">Cover Image URL</label>
                  <input value={form.coverImageUrl} onChange={(e) => setForm({ ...form, coverImageUrl: e.target.value })} placeholder="/uploads/..." className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-xs text-[#8C9BAA]">Tags (comma-separated)</label>
                  <input value={form.tagsText} onChange={(e) => setForm({ ...form, tagsText: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs text-[#8C9BAA]">Status</label>
                  <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as "DRAFT" | "PUBLISHED" })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white">
                    <option value="DRAFT">Draft</option>
                    <option value="PUBLISHED">Published</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-[#8C9BAA]">Publication Date</label>
                  <input type="date" value={form.publishedAt} onChange={(e) => setForm({ ...form, publishedAt: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-xs text-[#8C9BAA]">Reading Time (min)</label>
                  <input type="number" min={1} max={60} value={form.readingTimeMinutes} onChange={(e) => setForm({ ...form, readingTimeMinutes: Number(e.target.value) })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs text-[#8C9BAA]">SEO Title</label>
                  <input value={form.seoTitle} onChange={(e) => setForm({ ...form, seoTitle: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-xs text-[#8C9BAA]">SEO Description</label>
                  <input value={form.seoDescription} onChange={(e) => setForm({ ...form, seoDescription: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
                </div>
              </div>

              <div className="flex justify-end gap-3 border-t border-white/10 pt-4">
                <button type="button" onClick={() => setModalOpen(false)} className="border border-white/15 px-4 py-2 text-xs">Cancel</button>
                <button type="submit" disabled={saving} className="bg-[#D7FF64] px-5 py-2 text-xs font-semibold text-[#101216]">
                  {saving ? "Saving..." : "Save Article"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Article"
        description={`Permanently delete "${deleteTarget?.titleEn}"?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
      <AdminToast message={toast?.msg || null} type={toast?.type} onClose={() => setToast(null)} />
    </div>
  );
}
