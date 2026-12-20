"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Download, Eye, MailOpen, Mail, Search, Trash2, X } from "lucide-react";
import { AdminToast, ConfirmDialog } from "@/components/admin/AdminFeedback";

interface InquiryRow {
  id: string;
  fullName: string;
  company: string;
  email: string;
  whatsapp: string;
  projectCategory: string;
  industry: string;
  projectDescription: string;
  estimatedBudget: string | null;
  desiredTimeline: string;
  status: "NEW" | "CONTACTED" | "IN_PROGRESS" | "COMPLETED" | "ARCHIVED";
  isRead: boolean;
  internalNotes: string;
  deliveryStatus: string;
  createdAt: string;
}

const STATUSES = ["NEW", "CONTACTED", "IN_PROGRESS", "COMPLETED", "ARCHIVED"] as const;

export default function AdminInquiriesPage() {
  const [items, setItems] = useState<InquiryRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selected, setSelected] = useState<InquiryRow | null>(null);
  const [notesDraft, setNotesDraft] = useState("");
  const [savingNotes, setSavingNotes] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<InquiryRow | null>(null);
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);

  const buildParams = useCallback(() => {
    const params = new URLSearchParams();
    params.set("page", String(page));
    if (search) params.set("q", search);
    if (statusFilter) params.set("status", statusFilter);
    if (dateFrom) params.set("dateFrom", dateFrom);
    if (dateTo) params.set("dateTo", dateTo);
    return params;
  }, [page, search, statusFilter, dateFrom, dateTo]);

  const load = useCallback(async () => {
    setLoading(true);
    const res = await fetch(`/api/admin/inquiries?${buildParams().toString()}`);
    const data = await res.json().catch(() => ({}));
    if (data.ok) {
      setItems(data.items);
      setTotalPages(data.pagination?.totalPages || 1);
    }
    setLoading(false);
  }, [buildParams]);

  useEffect(() => {
    load();
  }, [load]);

  const updateInquiry = async (id: string, patch: Partial<InquiryRow>) => {
    const res = await fetch(`/api/admin/inquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.ok) {
      setToast({ msg: "Inquiry updated.", type: "success" });
      if (selected?.id === id) setSelected(data.item);
      load();
    } else {
      setToast({ msg: data.error || "Update failed.", type: "error" });
    }
  };

  const openDetails = (row: InquiryRow) => {
    setSelected(row);
    setNotesDraft(row.internalNotes || "");
    if (!row.isRead) {
      updateInquiry(row.id, { isRead: true });
    }
  };

  const saveNotes = async () => {
    if (!selected) return;
    setSavingNotes(true);
    await updateInquiry(selected.id, { internalNotes: notesDraft });
    setSavingNotes(false);
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    const res = await fetch(`/api/admin/inquiries/${deleteTarget.id}`, { method: "DELETE" });
    if (res.ok) {
      setToast({ msg: "Inquiry deleted.", type: "success" });
      if (selected?.id === deleteTarget.id) setSelected(null);
      setDeleteTarget(null);
      load();
    }
  };

  const csvUrl = `/api/admin/inquiries?${buildParams().toString()}&format=csv`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-editorial text-2xl font-semibold text-[#F2F3EE]">Contact Inquiries</h1>
          <p className="text-xs text-[#8C9BAA]">All submissions from vinslab.my.id /api/contact are stored persistently here.</p>
        </div>
        <a
          href={csvUrl}
          className="inline-flex items-center gap-2 border border-white/15 bg-[#1C2229] px-4 py-2.5 text-xs font-semibold text-[#F2F3EE] hover:border-[#D7FF64]"
        >
          <Download className="h-4 w-4 text-[#D7FF64]" />
          <span>Export CSV</span>
        </a>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <div className="relative lg:col-span-2">
          <Search className="pointer-events-none absolute top-3 left-3 h-4 w-4 text-[#8C9BAA]" />
          <input
            value={search}
            onChange={(e) => { setPage(1); setSearch(e.target.value); }}
            placeholder="Search name, company, email, category..."
            className="w-full border border-white/15 bg-[#14181E] py-2.5 pr-4 pl-9 text-sm text-white placeholder:text-[#8C9BAA]"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => { setPage(1); setStatusFilter(e.target.value); }}
          className="border border-white/15 bg-[#14181E] px-3 py-2.5 text-sm text-white"
        >
          <option value="">All Statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
        <input
          type="date"
          value={dateFrom}
          onChange={(e) => { setPage(1); setDateFrom(e.target.value); }}
          aria-label="Filter from date"
          className="border border-white/15 bg-[#14181E] px-3 py-2.5 text-sm text-white"
        />
        <input
          type="date"
          value={dateTo}
          onChange={(e) => { setPage(1); setDateTo(e.target.value); }}
          aria-label="Filter to date"
          className="border border-white/15 bg-[#14181E] px-3 py-2.5 text-sm text-white"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto border border-white/10 bg-[#14181E]">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-white/10 bg-[#1C2229] font-mono text-xs uppercase text-[#8C9BAA]">
            <tr>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3">Contact</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {loading ? (
              <tr><td colSpan={5} className="px-4 py-8 text-center text-[#8C9BAA]">Loading inquiries...</td></tr>
            ) : items.length === 0 ? (
              <tr><td colSpan={5} className="px-4 py-8 text-center text-[#8C9BAA]">No inquiries match your filters.</td></tr>
            ) : (
              items.map((row) => (
                <tr key={row.id} className={`hover:bg-[#1C2229]/50 ${!row.isRead ? "bg-[#D7FF64]/[0.03]" : ""}`}>
                  <td className="px-4 py-3.5 font-mono text-xs text-[#8C9BAA]">
                    {new Date(row.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-2">
                      {!row.isRead && <span className="h-2 w-2 rounded-full bg-[#D7FF64]" />}
                      <span className="font-medium text-[#F2F3EE]">{row.fullName}</span>
                    </div>
                    <div className="text-xs text-[#8C9BAA]">{row.company} · {row.email}</div>
                  </td>
                  <td className="px-4 py-3.5 text-xs text-[#CFD5DB]">
                    <div>{row.projectCategory}</div>
                    <div className="text-[#8C9BAA]">{row.industry}</div>
                  </td>
                  <td className="px-4 py-3.5">
                    <select
                      value={row.status}
                      onChange={(e) => updateInquiry(row.id, { status: e.target.value as InquiryRow["status"] })}
                      className="border border-white/15 bg-[#101216] px-2.5 py-1 font-mono text-xs text-[#D7FF64]"
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <div className="inline-flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => updateInquiry(row.id, { isRead: !row.isRead })}
                        title={row.isRead ? "Mark as unread" : "Mark as read"}
                        className="border border-white/15 p-2 text-[#CFD5DB] hover:border-[#D7FF64]"
                      >
                        {row.isRead ? <MailOpen className="h-3.5 w-3.5" /> : <Mail className="h-3.5 w-3.5 text-[#D7FF64]" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => openDetails(row)}
                        title="View details"
                        className="border border-white/15 p-2 text-[#CFD5DB] hover:border-[#D7FF64]"
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(row)}
                        title="Delete"
                        className="border border-white/15 p-2 text-[#CFD5DB] hover:border-red-400"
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

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between text-xs text-[#8C9BAA]">
          <span>Page {page} of {totalPages}</span>
          <div className="flex gap-2">
            <button type="button" disabled={page <= 1} onClick={() => setPage((p) => p - 1)} className="border border-white/15 px-3 py-1.5 disabled:opacity-40">Prev</button>
            <button type="button" disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)} className="border border-white/15 px-3 py-1.5 disabled:opacity-40">Next</button>
          </div>
        </div>
      )}

      {/* Detail Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-white/15 bg-[#14181E] p-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h2 className="font-editorial text-xl font-semibold text-[#F2F3EE]">{selected.fullName}</h2>
                <p className="text-xs text-[#8C9BAA]">{selected.company} · {new Date(selected.createdAt).toLocaleString()}</p>
              </div>
              <button type="button" onClick={() => setSelected(null)}><X className="h-5 w-5 text-[#8C9BAA]" /></button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 text-xs sm:grid-cols-2">
              <div className="border border-white/10 bg-[#101216] p-3">
                <span className="font-mono text-[#8C9BAA]">EMAIL</span>
                <div className="mt-1 text-sm text-white">{selected.email}</div>
              </div>
              <div className="border border-white/10 bg-[#101216] p-3">
                <span className="font-mono text-[#8C9BAA]">WHATSAPP</span>
                <div className="mt-1 text-sm text-white">{selected.whatsapp}</div>
              </div>
              <div className="border border-white/10 bg-[#101216] p-3">
                <span className="font-mono text-[#8C9BAA]">CATEGORY / INDUSTRY</span>
                <div className="mt-1 text-sm text-white">{selected.projectCategory} · {selected.industry}</div>
              </div>
              <div className="border border-white/10 bg-[#101216] p-3">
                <span className="font-mono text-[#8C9BAA]">TIMELINE / BUDGET</span>
                <div className="mt-1 text-sm text-white">{selected.desiredTimeline} · {selected.estimatedBudget || "-"}</div>
              </div>
            </div>

            <div className="mt-4 border border-white/10 bg-[#101216] p-4">
              <span className="font-mono text-xs text-[#8C9BAA]">PROJECT DESCRIPTION</span>
              <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[#CFD5DB]">
                {selected.projectDescription}
              </p>
            </div>

            <div className="mt-4">
              <label className="block font-mono text-xs text-[#8C9BAA]">INTERNAL NOTES</label>
              <textarea
                rows={3}
                value={notesDraft}
                onChange={(e) => setNotesDraft(e.target.value)}
                placeholder="Add private notes for the Vinlabs team..."
                className="mt-2 w-full border border-white/15 bg-[#101216] p-3 text-sm text-white"
              />
              <div className="mt-3 flex justify-end">
                <button
                  type="button"
                  onClick={saveNotes}
                  disabled={savingNotes}
                  className="bg-[#D7FF64] px-4 py-2 text-xs font-semibold text-[#101216] disabled:opacity-50"
                >
                  {savingNotes ? "Saving..." : "Save Internal Notes"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Inquiry"
        description={`Permanently delete inquiry from "${deleteTarget?.fullName}" (${deleteTarget?.company})?`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />
      <AdminToast message={toast?.msg || null} type={toast?.type} onClose={() => setToast(null)} />
    </div>
  );
}
