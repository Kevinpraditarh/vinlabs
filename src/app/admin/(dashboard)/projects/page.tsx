"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Pencil, Plus, Search, Trash2, X } from "lucide-react";
import { AdminToast, ConfirmDialog } from "@/components/admin/AdminFeedback";

interface ProjectRow {
  id: string;
  slug: string;
  code: string;
  titleId: string;
  titleEn: string;
  industryId: string;
  industryEn: string;
  engagementTypeId: string;
  engagementTypeEn: string;
  overviewId: string;
  overviewEn: string;
  challengeId: string;
  challengeEn: string;
  solutionApproachId: string;
  solutionApproachEn: string;
  techStack: string;
  thumbnailUrl: string | null;
  galleryImages: string;
  status: "DRAFT" | "PUBLISHED";
  isSampleTemplate: boolean;
  seoTitle: string | null;
  seoDescription: string | null;
  displayOrder: number;
}

const EMPTY_FORM = {
  titleId: "",
  titleEn: "",
  slug: "",
  code: "CS-04",
  industryId: "",
  industryEn: "",
  engagementTypeId: "Software Engineering",
  engagementTypeEn: "Software Engineering",
  overviewId: "",
  overviewEn: "",
  challengeId: "",
  challengeEn: "",
  solutionApproachId: "",
  solutionApproachEn: "",
  techStackText: "Next.js, TypeScript, PostgreSQL",
  thumbnailUrl: "",
  galleryText: "",
  status: "DRAFT" as "DRAFT" | "PUBLISHED",
  isSampleTemplate: false,
  seoTitle: "",
  seoDescription: "",
  displayOrder: 0,
};

export default function AdminProjectsPage() {
  const [items, setItems] = useState<ProjectRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<ProjectRow | null>(null);
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams();
    if (search) params.set("q", search);
    if (statusFilter) params.set("status", statusFilter);
    const res = await fetch(`/api/admin/projects?${params.toString()}`);
    const data = await res.json().catch(() => ({}));
    if (data.ok) setItems(data.items);
    setLoading(false);
  }, [search, statusFilter]);

  useEffect(() => {
    load();
  }, [load]);

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (row: ProjectRow) => {
    let stack: string[] = [];
    let gallery: string[] = [];
    try { stack = JSON.parse(row.techStack); } catch { stack = []; }
    try { gallery = JSON.parse(row.galleryImages); } catch { gallery = []; }
    setEditingId(row.id);
    setForm({
      titleId: row.titleId,
      titleEn: row.titleEn,
      slug: row.slug,
      code: row.code,
      industryId: row.industryId,
      industryEn: row.industryEn,
      engagementTypeId: row.engagementTypeId,
      engagementTypeEn: row.engagementTypeEn,
      overviewId: row.overviewId,
      overviewEn: row.overviewEn,
      challengeId: row.challengeId,
      challengeEn: row.challengeEn,
      solutionApproachId: row.solutionApproachId,
      solutionApproachEn: row.solutionApproachEn,
      techStackText: stack.join(", "),
      thumbnailUrl: row.thumbnailUrl || "",
      galleryText: gallery.join("\n"),
      status: row.status,
      isSampleTemplate: row.isSampleTemplate,
      seoTitle: row.seoTitle || "",
      seoDescription: row.seoDescription || "",
      displayOrder: row.displayOrder,
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      titleId: form.titleId,
      titleEn: form.titleEn,
      slug: form.slug || undefined,
      code: form.code,
      industryId: form.industryId,
      industryEn: form.industryEn,
      engagementTypeId: form.engagementTypeId,
      engagementTypeEn: form.engagementTypeEn,
      overviewId: form.overviewId,
      overviewEn: form.overviewEn,
      challengeId: form.challengeId,
      challengeEn: form.challengeEn,
      solutionApproachId: form.solutionApproachId,
      solutionApproachEn: form.solutionApproachEn,
      techStack: form.techStackText.split(",").map((s) => s.trim()).filter(Boolean),
      thumbnailUrl: form.thumbnailUrl.trim() || null,
      galleryImages: form.galleryText.split("\n").map((s) => s.trim()).filter(Boolean),
      status: form.status,
      isSampleTemplate: form.isSampleTemplate,
      seoTitle: form.seoTitle.trim() || null,
      seoDescription: form.seoDescription.trim() || null,
      displayOrder: Number(form.displayOrder) || 0,
    };

    const url = editingId ? `/api/admin/projects/${editingId}` : "/api/admin/projects";
    const method = editingId ? "PATCH" : "POST";
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    setSaving(false);

    if (!res.ok || !data.ok) {
      setToast({ msg: data.error || "Failed to save project.", type: "error" });
      return;
    }
    setModalOpen(false);
    setToast({ msg: editingId ? "Project updated." : "Project created.", type: "success" });
    load();
  };

  const togglePublish = async (row: ProjectRow) => {
    const nextStatus = row.status === "PUBLISHED" ? "DRAFT" : "PUBLISHED";
    const res = await fetch(`/api/admin/projects/${row.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
    if (res.ok) {
      setToast({ msg: `Project set to ${nextStatus}.`, type: "success" });
      load();
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    const res = await fetch(`/api/admin/projects/${deleteTarget.id}`, { method: "DELETE" });
    if (res.ok) {
      setToast({ msg: "Project deleted.", type: "success" });
      setDeleteTarget(null);
      load();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-editorial text-2xl font-semibold text-[#F2F3EE]">Projects &amp; Case Studies</h1>
          <p className="text-xs text-[#8C9BAA]">Manage portfolio items. Only Published projects appear on vinslab.my.id.</p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 bg-[#D7FF64] px-4 py-2.5 text-xs font-semibold text-[#101216]"
        >
          <Plus className="h-4 w-4" />
          <span>Create Project</span>
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="pointer-events-none absolute top-3 left-3 h-4 w-4 text-[#8C9BAA]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects..."
            className="w-full border border-white/15 bg-[#14181E] py-2.5 pr-4 pl-9 text-sm text-white placeholder:text-[#8C9BAA]"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border border-white/15 bg-[#14181E] px-4 py-2.5 text-sm text-white"
        >
          <option value="">All Status</option>
          <option value="PUBLISHED">Published</option>
          <option value="DRAFT">Draft</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto border border-white/10 bg-[#14181E]">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-white/10 bg-[#1C2229] font-mono text-xs uppercase text-[#8C9BAA]">
            <tr>
              <th className="px-4 py-3">Code</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Industry</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {loading ? (
              <tr><td colSpan={5} className="px-4 py-8 text-center text-[#8C9BAA]">Loading projects...</td></tr>
            ) : items.length === 0 ? (
              <tr><td colSpan={5} className="px-4 py-8 text-center text-[#8C9BAA]">No projects found.</td></tr>
            ) : (
              items.map((row) => (
                <tr key={row.id} className="hover:bg-[#1C2229]/50">
                  <td className="px-4 py-3.5 font-mono text-xs text-[#D7FF64]">{row.code}</td>
                  <td className="px-4 py-3.5">
                    <div className="font-medium text-[#F2F3EE]">{row.titleEn}</div>
                    <div className="font-mono text-[0.7rem] text-[#8C9BAA]">/projects/{row.slug}</div>
                  </td>
                  <td className="px-4 py-3.5 text-xs text-[#CFD5DB]">{row.industryEn}</td>
                  <td className="px-4 py-3.5">
                    <button
                      type="button"
                      onClick={() => togglePublish(row)}
                      className={`px-2.5 py-1 font-mono text-[0.68rem] font-semibold ${
                        row.status === "PUBLISHED"
                          ? "bg-[#D7FF64]/15 text-[#D7FF64] border border-[#D7FF64]/40"
                          : "bg-white/5 text-[#8C9BAA] border border-white/15"
                      }`}
                    >
                      {row.status}
                    </button>
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <div className="inline-flex gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(row)}
                        className="border border-white/15 p-2 text-[#CFD5DB] hover:border-[#D7FF64] hover:text-white"
                        aria-label="Edit project"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(row)}
                        className="border border-white/15 p-2 text-[#CFD5DB] hover:border-red-400 hover:text-red-300"
                        aria-label="Delete project"
                      >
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

      {/* Create/Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-white/15 bg-[#14181E] p-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h2 className="font-editorial text-xl font-semibold">
                {editingId ? "Edit Project" : "Create Project"}
              </h2>
              <button type="button" onClick={() => setModalOpen(false)} className="text-[#8C9BAA] hover:text-white">
                <X className="h-5 w-5" />
              </button>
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
                  <label className="block text-xs text-[#8C9BAA]">Slug (auto if blank)</label>
                  <input value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-xs text-[#8C9BAA]">Code</label>
                  <input value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-xs text-[#8C9BAA]">Industry (EN) *</label>
                  <input required value={form.industryEn} onChange={(e) => setForm({ ...form, industryEn: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-xs text-[#8C9BAA]">Industry (ID) *</label>
                  <input required value={form.industryId} onChange={(e) => setForm({ ...form, industryId: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs text-[#8C9BAA]">Overview (EN) *</label>
                  <textarea required rows={3} value={form.overviewEn} onChange={(e) => setForm({ ...form, overviewEn: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-xs text-[#8C9BAA]">Overview (ID) *</label>
                  <textarea required rows={3} value={form.overviewId} onChange={(e) => setForm({ ...form, overviewId: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
                </div>
              </div>

              <div>
                <label className="block text-xs text-[#8C9BAA]">Technologies (comma-separated)</label>
                <input value={form.techStackText} onChange={(e) => setForm({ ...form, techStackText: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs text-[#8C9BAA]">Thumbnail URL (from Media Library)</label>
                  <input value={form.thumbnailUrl} onChange={(e) => setForm({ ...form, thumbnailUrl: e.target.value })} placeholder="/uploads/..." className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-xs text-[#8C9BAA]">Status</label>
                  <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as "DRAFT" | "PUBLISHED" })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white">
                    <option value="DRAFT">Draft</option>
                    <option value="PUBLISHED">Published</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs text-[#8C9BAA]">Gallery Image URLs (one per line)</label>
                <textarea rows={2} value={form.galleryText} onChange={(e) => setForm({ ...form, galleryText: e.target.value })} placeholder="/uploads/img-1.webp" className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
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
                <button type="button" onClick={() => setModalOpen(false)} className="border border-white/15 px-4 py-2 text-xs text-[#CFD5DB]">
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="bg-[#D7FF64] px-5 py-2 text-xs font-semibold text-[#101216] disabled:opacity-50">
                  {saving ? "Saving..." : "Save Project"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Project"
        description={`Are you sure you want to permanently delete "${deleteTarget?.titleEn}"?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      <AdminToast message={toast?.msg || null} type={toast?.type} onClose={() => setToast(null)} />
    </div>
  );
}
