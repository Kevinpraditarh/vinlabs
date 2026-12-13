"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Pencil, Plus, Trash2, X } from "lucide-react";
import { AdminToast, ConfirmDialog } from "@/components/admin/AdminFeedback";

interface TestimonialRow {
  id: string;
  clientName: string;
  position: string;
  company: string;
  quoteId: string;
  quoteEn: string;
  photoUrl: string | null;
  isPublished: boolean;
  displayOrder: number;
}

const EMPTY_FORM = {
  clientName: "",
  position: "",
  company: "",
  quoteId: "",
  quoteEn: "",
  photoUrl: "",
  isPublished: false,
  displayOrder: 0,
};

export default function AdminTestimonialsPage() {
  const [items, setItems] = useState<TestimonialRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<TestimonialRow | null>(null);
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/admin/testimonials");
    const data = await res.json().catch(() => ({}));
    if (data.ok) setItems(data.items);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const url = editingId ? `/api/admin/testimonials/${editingId}` : "/api/admin/testimonials";
    const res = await fetch(url, {
      method: editingId ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        photoUrl: form.photoUrl.trim() || null,
        displayOrder: Number(form.displayOrder) || 0,
      }),
    });
    const data = await res.json().catch(() => ({}));
    setSaving(false);
    if (!res.ok || !data.ok) {
      setToast({ msg: data.error || "Failed to save testimonial.", type: "error" });
      return;
    }
    setModalOpen(false);
    setToast({ msg: editingId ? "Testimonial updated." : "Testimonial created.", type: "success" });
    load();
  };

  const togglePublish = async (row: TestimonialRow) => {
    const res = await fetch(`/api/admin/testimonials/${row.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isPublished: !row.isPublished }),
    });
    if (res.ok) {
      setToast({ msg: "Publication status updated.", type: "success" });
      load();
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    const res = await fetch(`/api/admin/testimonials/${deleteTarget.id}`, { method: "DELETE" });
    if (res.ok) {
      setToast({ msg: "Testimonial deleted.", type: "success" });
      setDeleteTarget(null);
      load();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-editorial text-2xl font-semibold text-[#F2F3EE]">Testimonials</h1>
          <p className="text-xs text-[#8C9BAA]">Only verified, published client testimonials appear on the public Trust section.</p>
        </div>
        <button
          type="button"
          onClick={() => { setEditingId(null); setForm(EMPTY_FORM); setModalOpen(true); }}
          className="inline-flex items-center gap-2 bg-[#D7FF64] px-4 py-2.5 text-xs font-semibold text-[#101216]"
        >
          <Plus className="h-4 w-4" />
          <span>Add Testimonial</span>
        </button>
      </div>

      <div className="overflow-x-auto border border-white/10 bg-[#14181E]">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-white/10 bg-[#1C2229] font-mono text-xs uppercase text-[#8C9BAA]">
            <tr>
              <th className="px-4 py-3">Client</th>
              <th className="px-4 py-3">Company</th>
              <th className="px-4 py-3">Quote</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {loading ? (
              <tr><td colSpan={5} className="px-4 py-8 text-center text-[#8C9BAA]">Loading...</td></tr>
            ) : items.length === 0 ? (
              <tr><td colSpan={5} className="px-4 py-8 text-center text-[#8C9BAA]">No testimonials added yet.</td></tr>
            ) : (
              items.map((row) => (
                <tr key={row.id} className="hover:bg-[#1C2229]/50">
                  <td className="px-4 py-3.5">
                    <div className="font-medium text-[#F2F3EE]">{row.clientName}</div>
                    <div className="text-xs text-[#8C9BAA]">{row.position}</div>
                  </td>
                  <td className="px-4 py-3.5 text-xs text-[#CFD5DB]">{row.company}</td>
                  <td className="max-w-sm truncate px-4 py-3.5 text-xs text-[#8C9BAA]">{row.quoteEn}</td>
                  <td className="px-4 py-3.5">
                    <button
                      type="button"
                      onClick={() => togglePublish(row)}
                      className={`px-2.5 py-1 font-mono text-[0.68rem] font-semibold ${
                        row.isPublished
                          ? "border border-[#D7FF64]/40 bg-[#D7FF64]/15 text-[#D7FF64]"
                          : "border border-white/15 bg-white/5 text-[#8C9BAA]"
                      }`}
                    >
                      {row.isPublished ? "PUBLISHED" : "DRAFT"}
                    </button>
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <div className="inline-flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(row.id);
                          setForm({
                            clientName: row.clientName,
                            position: row.position,
                            company: row.company,
                            quoteId: row.quoteId,
                            quoteEn: row.quoteEn,
                            photoUrl: row.photoUrl || "",
                            isPublished: row.isPublished,
                            displayOrder: row.displayOrder,
                          });
                          setModalOpen(true);
                        }}
                        className="border border-white/15 p-2 text-[#CFD5DB] hover:border-[#D7FF64]"
                      >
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
          <div className="w-full max-w-2xl border border-white/15 bg-[#14181E] p-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h2 className="font-editorial text-xl font-semibold">{editingId ? "Edit Testimonial" : "Add Testimonial"}</h2>
              <button type="button" onClick={() => setModalOpen(false)}><X className="h-5 w-5 text-[#8C9BAA]" /></button>
            </div>
            <form onSubmit={handleSave} className="mt-5 space-y-4 text-sm">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs text-[#8C9BAA]">Client Name *</label>
                  <input required value={form.clientName} onChange={(e) => setForm({ ...form, clientName: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-xs text-[#8C9BAA]">Position *</label>
                  <input required value={form.position} onChange={(e) => setForm({ ...form, position: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-xs text-[#8C9BAA]">Company *</label>
                  <input required value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
                </div>
              </div>
              <div>
                <label className="block text-xs text-[#8C9BAA]">Testimonial (EN) *</label>
                <textarea required rows={3} value={form.quoteEn} onChange={(e) => setForm({ ...form, quoteEn: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
              </div>
              <div>
                <label className="block text-xs text-[#8C9BAA]">Testimonial (ID) *</label>
                <textarea required rows={3} value={form.quoteId} onChange={(e) => setForm({ ...form, quoteId: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs text-[#8C9BAA]">Photo / Logo URL</label>
                  <input value={form.photoUrl} onChange={(e) => setForm({ ...form, photoUrl: e.target.value })} placeholder="/uploads/..." className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
                </div>
                <div className="flex items-end pb-2">
                  <label className="flex items-center gap-2 text-xs text-[#CFD5DB]">
                    <input type="checkbox" checked={form.isPublished} onChange={(e) => setForm({ ...form, isPublished: e.target.checked })} className="accent-[#D7FF64]" />
                    <span>Publish on public website</span>
                  </label>
                </div>
              </div>
              <div className="flex justify-end gap-3 border-t border-white/10 pt-4">
                <button type="button" onClick={() => setModalOpen(false)} className="border border-white/15 px-4 py-2 text-xs">Cancel</button>
                <button type="submit" disabled={saving} className="bg-[#D7FF64] px-5 py-2 text-xs font-semibold text-[#101216]">
                  {saving ? "Saving..." : "Save Testimonial"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Testimonial"
        description={`Delete testimonial from "${deleteTarget?.clientName}"?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
      <AdminToast message={toast?.msg || null} type={toast?.type} onClose={() => setToast(null)} />
    </div>
  );
}
