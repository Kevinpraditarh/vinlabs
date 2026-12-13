"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Pencil, Plus, Trash2, X } from "lucide-react";
import { AdminToast, ConfirmDialog } from "@/components/admin/AdminFeedback";

interface ClientRow {
  id: string;
  companyName: string;
  logoUrl: string | null;
  websiteUrl: string | null;
  displayOrder: number;
  isVisible: boolean;
}

const EMPTY_FORM = {
  companyName: "",
  logoUrl: "",
  websiteUrl: "",
  displayOrder: 0,
  isVisible: false,
};

export default function AdminClientsPage() {
  const [items, setItems] = useState<ClientRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<ClientRow | null>(null);
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetch("/api/admin/clients");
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
    const url = editingId ? `/api/admin/clients/${editingId}` : "/api/admin/clients";
    const res = await fetch(url, {
      method: editingId ? "PATCH" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        companyName: form.companyName,
        logoUrl: form.logoUrl.trim() || null,
        websiteUrl: form.websiteUrl.trim() || null,
        displayOrder: Number(form.displayOrder) || 0,
        isVisible: form.isVisible,
      }),
    });
    const data = await res.json().catch(() => ({}));
    setSaving(false);
    if (!res.ok || !data.ok) {
      setToast({ msg: data.error || "Failed to save client.", type: "error" });
      return;
    }
    setModalOpen(false);
    setToast({ msg: editingId ? "Client updated." : "Client added.", type: "success" });
    load();
  };

  const toggleVisibility = async (row: ClientRow) => {
    const res = await fetch(`/api/admin/clients/${row.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isVisible: !row.isVisible }),
    });
    if (res.ok) {
      setToast({ msg: "Visibility updated.", type: "success" });
      load();
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    const res = await fetch(`/api/admin/clients/${deleteTarget.id}`, { method: "DELETE" });
    if (res.ok) {
      setToast({ msg: "Client deleted.", type: "success" });
      setDeleteTarget(null);
      load();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-editorial text-2xl font-semibold text-[#F2F3EE]">Clients &amp; Partners</h1>
          <p className="text-xs text-[#8C9BAA]">Manage verified client &amp; partner logos displayed on the public website.</p>
        </div>
        <button
          type="button"
          onClick={() => { setEditingId(null); setForm(EMPTY_FORM); setModalOpen(true); }}
          className="inline-flex items-center gap-2 bg-[#D7FF64] px-4 py-2.5 text-xs font-semibold text-[#101216]"
        >
          <Plus className="h-4 w-4" />
          <span>Add Client / Partner</span>
        </button>
      </div>

      <div className="overflow-x-auto border border-white/10 bg-[#14181E]">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-white/10 bg-[#1C2229] font-mono text-xs uppercase text-[#8C9BAA]">
            <tr>
              <th className="px-4 py-3">Order</th>
              <th className="px-4 py-3">Company</th>
              <th className="px-4 py-3">Website</th>
              <th className="px-4 py-3">Visibility</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {loading ? (
              <tr><td colSpan={5} className="px-4 py-8 text-center text-[#8C9BAA]">Loading...</td></tr>
            ) : items.length === 0 ? (
              <tr><td colSpan={5} className="px-4 py-8 text-center text-[#8C9BAA]">No clients or partners added yet.</td></tr>
            ) : (
              items.map((row) => (
                <tr key={row.id} className="hover:bg-[#1C2229]/50">
                  <td className="px-4 py-3.5 font-mono text-xs text-[#8C9BAA]">#{row.displayOrder}</td>
                  <td className="px-4 py-3.5 font-medium text-[#F2F3EE]">{row.companyName}</td>
                  <td className="px-4 py-3.5 font-mono text-xs text-[#8C9BAA]">{row.websiteUrl || "-"}</td>
                  <td className="px-4 py-3.5">
                    <button
                      type="button"
                      onClick={() => toggleVisibility(row)}
                      className={`px-2.5 py-1 font-mono text-[0.68rem] font-semibold ${
                        row.isVisible
                          ? "border border-[#D7FF64]/40 bg-[#D7FF64]/15 text-[#D7FF64]"
                          : "border border-white/15 bg-white/5 text-[#8C9BAA]"
                      }`}
                    >
                      {row.isVisible ? "VISIBLE" : "HIDDEN"}
                    </button>
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <div className="inline-flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(row.id);
                          setForm({
                            companyName: row.companyName,
                            logoUrl: row.logoUrl || "",
                            websiteUrl: row.websiteUrl || "",
                            displayOrder: row.displayOrder,
                            isVisible: row.isVisible,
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
          <div className="w-full max-w-lg border border-white/15 bg-[#14181E] p-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <h2 className="font-editorial text-xl font-semibold">{editingId ? "Edit Client" : "Add Client"}</h2>
              <button type="button" onClick={() => setModalOpen(false)}><X className="h-5 w-5 text-[#8C9BAA]" /></button>
            </div>
            <form onSubmit={handleSave} className="mt-5 space-y-4 text-sm">
              <div>
                <label className="block text-xs text-[#8C9BAA]">Company Name *</label>
                <input required value={form.companyName} onChange={(e) => setForm({ ...form, companyName: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
              </div>
              <div>
                <label className="block text-xs text-[#8C9BAA]">Logo URL (upload via Media Library)</label>
                <input value={form.logoUrl} onChange={(e) => setForm({ ...form, logoUrl: e.target.value })} placeholder="/uploads/logo.png" className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-[#8C9BAA]">Website URL</label>
                  <input value={form.websiteUrl} onChange={(e) => setForm({ ...form, websiteUrl: e.target.value })} placeholder="https://..." className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-xs text-[#8C9BAA]">Display Order</label>
                  <input type="number" value={form.displayOrder} onChange={(e) => setForm({ ...form, displayOrder: Number(e.target.value) })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
                </div>
              </div>
              <label className="flex items-center gap-2 text-xs text-[#CFD5DB]">
                <input type="checkbox" checked={form.isVisible} onChange={(e) => setForm({ ...form, isVisible: e.target.checked })} className="accent-[#D7FF64]" />
                <span>Visible on public website</span>
              </label>
              <div className="flex justify-end gap-3 border-t border-white/10 pt-4">
                <button type="button" onClick={() => setModalOpen(false)} className="border border-white/15 px-4 py-2 text-xs">Cancel</button>
                <button type="submit" disabled={saving} className="bg-[#D7FF64] px-5 py-2 text-xs font-semibold text-[#101216]">
                  {saving ? "Saving..." : "Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Client / Partner"
        description={`Remove "${deleteTarget?.companyName}" from the directory?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
      <AdminToast message={toast?.msg || null} type={toast?.type} onClose={() => setToast(null)} />
    </div>
  );
}
