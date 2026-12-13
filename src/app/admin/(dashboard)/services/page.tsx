"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Pencil, Plus, Trash2, X } from "lucide-react";
import { AdminToast, ConfirmDialog } from "@/components/admin/AdminFeedback";

interface ServiceRow {
  id: string;
  slug: string;
  code: string;
  icon: string;
  titleId: string;
  titleEn: string;
  shortDescriptionId: string;
  shortDescriptionEn: string;
  capabilities: string;
  displayOrder: number;
  isActive: boolean;
}

const EMPTY_FORM = {
  code: "CAP-09",
  icon: "Layers",
  titleId: "",
  titleEn: "",
  slug: "",
  shortDescriptionId: "",
  shortDescriptionEn: "",
  featuresText: "",
  displayOrder: 0,
  isActive: true,
};

export default function AdminServicesPage() {
  const [items, setItems] = useState<ServiceRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<ServiceRow | null>(null);
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/admin/services");
    const data = await res.json().catch(() => ({}));
    if (data.ok) setItems(data.items);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const openEdit = (row: ServiceRow) => {
    let caps: { id: string; en: string }[] = [];
    try { caps = JSON.parse(row.capabilities); } catch { caps = []; }
    setEditingId(row.id);
    setForm({
      code: row.code,
      icon: row.icon,
      titleId: row.titleId,
      titleEn: row.titleEn,
      slug: row.slug,
      shortDescriptionId: row.shortDescriptionId,
      shortDescriptionEn: row.shortDescriptionEn,
      featuresText: caps.map((c) => c.en).join("\n"),
      displayOrder: row.displayOrder,
      isActive: row.isActive,
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const features = form.featuresText.split("\n").map((s) => s.trim()).filter(Boolean);
    const payload = {
      code: form.code,
      icon: form.icon,
      titleId: form.titleId,
      titleEn: form.titleEn,
      slug: form.slug || undefined,
      shortDescriptionId: form.shortDescriptionId,
      shortDescriptionEn: form.shortDescriptionEn,
      features,
      displayOrder: Number(form.displayOrder) || 0,
      isActive: form.isActive,
    };
    const url = editingId ? `/api/admin/services/${editingId}` : "/api/admin/services";
    const res = await fetch(url, {
      method: editingId ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    setSaving(false);
    if (!res.ok || !data.ok) {
      setToast({ msg: data.error || "Failed to save service.", type: "error" });
      return;
    }
    setModalOpen(false);
    setToast({ msg: editingId ? "Service updated." : "Service created.", type: "success" });
    load();
  };

  const toggleActive = async (row: ServiceRow) => {
    const res = await fetch(`/api/admin/services/${row.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: !row.isActive }),
    });
    if (res.ok) {
      setToast({ msg: `Service ${!row.isActive ? "activated" : "deactivated"}.`, type: "success" });
      load();
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    const res = await fetch(`/api/admin/services/${deleteTarget.id}`, { method: "DELETE" });
    if (res.ok) {
      setToast({ msg: "Service deleted.", type: "success" });
      setDeleteTarget(null);
      load();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-editorial text-2xl font-semibold text-[#F2F3EE]">Services &amp; Capabilities</h1>
          <p className="text-xs text-[#8C9BAA]">Control active services, features, and display order on the public website.</p>
        </div>
        <button
          type="button"
          onClick={() => { setEditingId(null); setForm(EMPTY_FORM); setModalOpen(true); }}
          className="inline-flex items-center gap-2 bg-[#D7FF64] px-4 py-2.5 text-xs font-semibold text-[#101216]"
        >
          <Plus className="h-4 w-4" />
          <span>Add Service</span>
        </button>
      </div>

      <div className="overflow-x-auto border border-white/10 bg-[#14181E]">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-white/10 bg-[#1C2229] font-mono text-xs uppercase text-[#8C9BAA]">
            <tr>
              <th className="px-4 py-3">Order</th>
              <th className="px-4 py-3">Code</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {loading ? (
              <tr><td colSpan={5} className="px-4 py-8 text-center text-[#8C9BAA]">Loading services...</td></tr>
            ) : (
              items.map((row) => (
                <tr key={row.id} className="hover:bg-[#1C2229]/50">
                  <td className="px-4 py-3.5 font-mono text-xs text-[#8C9BAA]">#{row.displayOrder}</td>
                  <td className="px-4 py-3.5 font-mono text-xs text-[#D7FF64]">{row.code}</td>
                  <td className="px-4 py-3.5 font-medium text-[#F2F3EE]">{row.titleEn}</td>
                  <td className="px-4 py-3.5">
                    <button
                      type="button"
                      onClick={() => toggleActive(row)}
                      className={`px-2.5 py-1 font-mono text-[0.68rem] font-semibold ${
                        row.isActive
                          ? "border border-[#D7FF64]/40 bg-[#D7FF64]/15 text-[#D7FF64]"
                          : "border border-white/15 bg-white/5 text-[#8C9BAA]"
                      }`}
                    >
                      {row.isActive ? "ACTIVE" : "INACTIVE"}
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
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-white/15 bg-[#14181E] p-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h2 className="font-editorial text-xl font-semibold">{editingId ? "Edit Service" : "Add Service"}</h2>
              <button type="button" onClick={() => setModalOpen(false)}><X className="h-5 w-5 text-[#8C9BAA]" /></button>
            </div>
            <form onSubmit={handleSave} className="mt-5 space-y-4 text-sm">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs text-[#8C9BAA]">Code</label>
                  <input value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-xs text-[#8C9BAA]">Icon Name</label>
                  <input value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-xs text-[#8C9BAA]">Display Order</label>
                  <input type="number" value={form.displayOrder} onChange={(e) => setForm({ ...form, displayOrder: Number(e.target.value) })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs text-[#8C9BAA]">Title (EN) *</label>
                  <input required value={form.titleEn} onChange={(e) => setForm({ ...form, titleEn: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-xs text-[#8C9BAA]">Title (ID) *</label>
                  <input required value={form.titleId} onChange={(e) => setForm({ ...form, titleId: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
                </div>
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs text-[#8C9BAA]">Description (EN) *</label>
                  <textarea required rows={3} value={form.shortDescriptionEn} onChange={(e) => setForm({ ...form, shortDescriptionEn: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-xs text-[#8C9BAA]">Description (ID) *</label>
                  <textarea required rows={3} value={form.shortDescriptionId} onChange={(e) => setForm({ ...form, shortDescriptionId: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
                </div>
              </div>
              <div>
                <label className="block text-xs text-[#8C9BAA]">Features / Capabilities (one per line)</label>
                <textarea rows={4} value={form.featuresText} onChange={(e) => setForm({ ...form, featuresText: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
              </div>
              <label className="flex items-center gap-2 text-xs text-[#CFD5DB]">
                <input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} className="accent-[#D7FF64]" />
                <span>Active on public website</span>
              </label>
              <div className="flex justify-end gap-3 border-t border-white/10 pt-4">
                <button type="button" onClick={() => setModalOpen(false)} className="border border-white/15 px-4 py-2 text-xs">Cancel</button>
                <button type="submit" disabled={saving} className="bg-[#D7FF64] px-5 py-2 text-xs font-semibold text-[#101216]">
                  {saving ? "Saving..." : "Save Service"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Service"
        description={`Permanently delete "${deleteTarget?.titleEn}"?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
      <AdminToast message={toast?.msg || null} type={toast?.type} onClose={() => setToast(null)} />
    </div>
  );
}
