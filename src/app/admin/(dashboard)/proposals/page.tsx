"use client";

import React, { useMemo, useState } from "react";
import { Download, FileText, Plus, Trash2 } from "lucide-react";
import { AdminToast } from "@/components/admin/AdminFeedback";
import {
  generateVinslabProposalPdf,
  type ProposalCostItem,
  type ProposalData,
  type ProposalPhase,
} from "@/lib/proposal-pdf";

function createDefaultProposal(): ProposalData {
  const year = new Date().getFullYear();
  const code = String(Date.now()).slice(-4);
  const today = new Date().toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return {
    proposalNumber: `VLB/PROP/${year}/${code}`,
    date: today,
    validDays: 14,
    clientCompany: "PT Contoh Mitra Sejahtera",
    clientPic: "Bapak / Ibu Pimpinan",
    clientPosition: "Direktur Operasional",
    clientAddress: "Surabaya, Jawa Timur",
    projectTitle: "Pengembangan Sistem Informasi & Aplikasi Digital Terpadu",
    executiveSummary:
      "Proposal ini disusun oleh Vinslab Teknologi Indonesia untuk membantu organisasi Anda mendigitalisasi alur operasional inti, menyatukan data lintas divisi secara real-time, serta menghadirkan antarmuka modern yang cepat, aman, dan mudah dikembangkan jangka panjang.",
    scopeItems: [
      "Analisis alur kerja operasional, desain arsitektur sistem, dan perancangan database relasional.",
      "Pengembangan antarmuka web/mobile responsif dengan sistem autentikasi & kontrol akses peran (RBAC).",
      "Dashboard manajemen eksekutif lengkap dengan fitur ekspor laporan PDF & Excel.",
      "Pengujian menyeluruh (QA), deployment produksi, dokumentasi teknis, serta pelatihan pengguna.",
    ],
    phases: [
      {
        id: "p1",
        name: "Phase 01 — Discovery & UI/UX Blueprint",
        duration: "Minggu 1 – 2",
        deliverables: "Dokumen spesifikasi kebutuhan, skema database, & prototipe UI/UX tervalidasi.",
      },
      {
        id: "p2",
        name: "Phase 02 — Core Engineering & Integration",
        duration: "Minggu 3 – 7",
        deliverables: "Pembangunan modul inti backend & frontend, integrasi API, serta demo sprint berkala.",
      },
      {
        id: "p3",
        name: "Phase 03 — QA, Hardening & Go-Live",
        duration: "Minggu 8",
        deliverables: "UAT bersama tim klien, deployment produksi, serah terima kode, & pelatihan admin.",
      },
    ],
    costItems: [
      {
        id: "c1",
        name: "Analisis Sistem, Arsitektur & Desain UI/UX",
        description: "Pemetaan alur bisnis, desain antarmuka, dan struktur database relasional.",
        qty: 1,
        unitPrice: 5000000,
      },
      {
        id: "c2",
        name: "Pengembangan Aplikasi Inti & Panel Admin",
        description: "Modul operasional utama, RBAC, dan dashboard pelaporan.",
        qty: 1,
        unitPrice: 15000000,
      },
      {
        id: "c3",
        name: "Quality Assurance, Deployment & Pelatihan",
        description: "Pengujian fungsional, setup server/cloud, dan sesi training tim.",
        qty: 1,
        unitPrice: 4000000,
      },
    ],
    discountAmount: 0,
    includePpn: false,
    paymentTerms: [
      "Termin 1 (40%): Dibayarkan saat persetujuan proposal / penandatanganan SPK.",
      "Termin 2 (30%): Dibayarkan saat seluruh modul inti selesai di lingkungan staging (UAT).",
      "Termin 3 (30%): Dibayarkan saat aplikasi Go-Live dan serah terima dokumentasi selesai.",
    ],
    warrantyNote:
      "Garansi perbaikan bug gratis selama 30 hari kalender pasca Go-Live di luar penambahan fitur baru.",
    signerName: "M. Kevin Pradita Ramadhan Hidayat",
    signerTitle: "Founder & Principal Engineer — Vinslab Teknologi Indonesia",
  };
}

export default function AdminProposalsPage() {
  const [data, setData] = useState<ProposalData>(() => createDefaultProposal());
  const [generating, setGenerating] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);

  const totals = useMemo(() => {
    const subtotal = data.costItems.reduce(
      (sum, item) => sum + (Number(item.qty) || 1) * (Number(item.unitPrice) || 0),
      0
    );
    const afterDiscount = Math.max(0, subtotal - (Number(data.discountAmount) || 0));
    const ppn = data.includePpn ? Math.round(afterDiscount * 0.11) : 0;
    return { subtotal, ppn, grandTotal: afterDiscount + ppn };
  }, [data.costItems, data.discountAmount, data.includePpn]);

  const applyPreset = (preset: "web" | "mobile" | "erp") => {
    if (preset === "web") {
      setData((prev) => ({
        ...prev,
        projectTitle: "Pengembangan Corporate Website & Sistem CMS Modern",
        costItems: [
          { id: "w1", name: "Desain UI/UX Editorial & Responsive", description: "Desain kustom desktop & mobile sesuai identitas brand.", qty: 1, unitPrice: 2500000 },
          { id: "w2", name: "Pengembangan Website & Admin CMS", description: "Next.js, SEO, manajemen konten & formulir kontak.", qty: 1, unitPrice: 4500000 },
          { id: "w3", name: "Deployment, Domain & Optimasi SEO", description: "Setup production, SSL, sitemap, & Google Search Console.", qty: 1, unitPrice: 1000000 },
        ],
      }));
    } else if (preset === "mobile") {
      setData((prev) => ({
        ...prev,
        projectTitle: "Pengembangan Aplikasi Mobile Flutter (Android & iOS) + Backend API",
        costItems: [
          { id: "m1", name: "UI/UX Mobile App & Prototyping", description: "Desain alur pengguna Android & iOS.", qty: 1, unitPrice: 5000000 },
          { id: "m2", name: "Pengembangan Aplikasi Mobile Flutter", description: "Cross-platform Android & iOS lengkap dengan notifikasi.", qty: 1, unitPrice: 12000000 },
          { id: "m3", name: "Backend API, Database & Rilis Store", description: "REST API aman, dashboard admin, & publikasi Play Store / App Store.", qty: 1, unitPrice: 8000000 },
        ],
      }));
    } else {
      setData((prev) => ({
        ...prev,
        projectTitle: "Pengembangan Sistem Mini ERP & Manajemen Operasional Terpadu",
        costItems: [
          { id: "e1", name: "Analisis Proses Bisnis & Arsitektur Database", description: "Pemetaan SOP, relasi master data, & role access.", qty: 1, unitPrice: 6000000 },
          { id: "e2", name: "Modul Penjualan, Quotation, Invoice & Inventaris", description: "Kop surat otomatis, ekspor PDF/Excel/Word, & tracking.", qty: 1, unitPrice: 20000000 },
          { id: "e3", name: "Dashboard Manajemen, QA & Pelatihan Tim", description: "Analitik omzet, UAT, deployment, & training pengguna.", qty: 1, unitPrice: 6000000 },
        ],
      }));
    }
    setToast({ msg: "Template proposal diterapkan.", type: "success" });
  };

  const updateCostItem = (id: string, patch: Partial<ProposalCostItem>) => {
    setData((prev) => ({
      ...prev,
      costItems: prev.costItems.map((c) => (c.id === id ? { ...c, ...patch } : c)),
    }));
  };

  const updatePhase = (id: string, patch: Partial<ProposalPhase>) => {
    setData((prev) => ({
      ...prev,
      phases: prev.phases.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }));
  };

  const handleDownload = async () => {
    setGenerating(true);
    try {
      await generateVinslabProposalPdf(data);
      setToast({ msg: "Proposal PDF profesional berhasil diunduh!", type: "success" });
    } catch {
      setToast({ msg: "Gagal membuat Proposal PDF.", type: "error" });
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="max-w-5xl space-y-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#D7FF64]">
            <FileText className="h-3.5 w-3.5" />
            <span>VINSLAB INTERNAL SALES &amp; PROPOSAL STUDIO</span>
          </p>
          <h1 className="font-editorial mt-2 text-2xl font-semibold text-[#F2F3EE] sm:text-3xl">
            Proposal Builder (3-Page Executive PDF)
          </h1>
          <p className="mt-1 text-xs text-[#8C9BAA]">
            Susun proposal penawaran resmi Vinslab (Cover Dark Editorial, Executive Summary, Scope, Timeline, RAB, &amp; Lembar Tanda Tangan).
          </p>
        </div>

        <button
          type="button"
          onClick={handleDownload}
          disabled={generating}
          className="inline-flex items-center gap-2 bg-[#D7FF64] px-5 py-3 text-xs font-semibold text-[#101216] transition-opacity hover:opacity-90 disabled:opacity-50"
        >
          <Download className="h-4 w-4" />
          <span>{generating ? "Generating PDF..." : "Download Proposal PDF"}</span>
        </button>
      </div>

      {/* Quick Presets */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-xs text-[#8C9BAA]">Quick Template:</span>
        <button type="button" onClick={() => applyPreset("web")} className="border border-white/15 bg-[#1C2229] px-3 py-1.5 text-xs text-[#F2F3EE] hover:border-[#D7FF64]">
          Corporate Web &amp; CMS
        </button>
        <button type="button" onClick={() => applyPreset("mobile")} className="border border-white/15 bg-[#1C2229] px-3 py-1.5 text-xs text-[#F2F3EE] hover:border-[#D7FF64]">
          Mobile App (Flutter)
        </button>
        <button type="button" onClick={() => applyPreset("erp")} className="border border-white/15 bg-[#1C2229] px-3 py-1.5 text-xs text-[#F2F3EE] hover:border-[#D7FF64]">
          Mini ERP / Sistem Bisnis
        </button>
      </div>

      {/* 01. Document & Client Info */}
      <section className="space-y-4 border border-white/10 bg-[#14181E] p-6 text-sm">
        <h2 className="font-mono text-xs uppercase tracking-wider text-[#D7FF64]">
          01 // Informasi Dokumen &amp; Klien
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-xs text-[#8C9BAA]">Nomor Proposal</label>
            <input value={data.proposalNumber} onChange={(e) => setData({ ...data, proposalNumber: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
          </div>
          <div>
            <label className="block text-xs text-[#8C9BAA]">Tanggal</label>
            <input value={data.date} onChange={(e) => setData({ ...data, date: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
          </div>
          <div>
            <label className="block text-xs text-[#8C9BAA]">Masa Berlaku (Hari)</label>
            <input type="number" value={data.validDays} onChange={(e) => setData({ ...data, validDays: Number(e.target.value) })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs text-[#8C9BAA]">Nama Perusahaan Klien *</label>
            <input value={data.clientCompany} onChange={(e) => setData({ ...data, clientCompany: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
          </div>
          <div>
            <label className="block text-xs text-[#8C9BAA]">Nama PIC / Penerima</label>
            <input value={data.clientPic} onChange={(e) => setData({ ...data, clientPic: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
          </div>
          <div>
            <label className="block text-xs text-[#8C9BAA]">Jabatan PIC</label>
            <input value={data.clientPosition} onChange={(e) => setData({ ...data, clientPosition: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
          </div>
          <div>
            <label className="block text-xs text-[#8C9BAA]">Kota / Alamat Klien</label>
            <input value={data.clientAddress} onChange={(e) => setData({ ...data, clientAddress: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
          </div>
        </div>
      </section>

      {/* 02. Project Overview & Scope */}
      <section className="space-y-4 border border-white/10 bg-[#14181E] p-6 text-sm">
        <h2 className="font-mono text-xs uppercase tracking-wider text-[#D7FF64]">
          02 // Judul Proyek, Ringkasan Eksekutif &amp; Ruang Lingkup
        </h2>
        <div>
          <label className="block text-xs text-[#8C9BAA]">Judul Proposal Proyek</label>
          <input value={data.projectTitle} onChange={(e) => setData({ ...data, projectTitle: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
        </div>
        <div>
          <label className="block text-xs text-[#8C9BAA]">Ringkasan Eksekutif</label>
          <textarea rows={3} value={data.executiveSummary} onChange={(e) => setData({ ...data, executiveSummary: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
        </div>
        <div>
          <label className="block text-xs text-[#8C9BAA]">Ruang Lingkup Pekerjaan (1 baris = 1 poin)</label>
          <textarea
            rows={5}
            value={data.scopeItems.join("\n")}
            onChange={(e) => setData({ ...data, scopeItems: e.target.value.split("\n") })}
            className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white"
          />
        </div>
      </section>

      {/* 03. Phases / Timeline */}
      <section className="space-y-4 border border-white/10 bg-[#14181E] p-6 text-sm">
        <div className="flex items-center justify-between">
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#D7FF64]">
            03 // Tahapan &amp; Timeline
          </h2>
          <button
            type="button"
            onClick={() =>
              setData((prev) => ({
                ...prev,
                phases: [
                  ...prev.phases,
                  { id: String(Date.now()), name: "Phase Baru", duration: "Minggu X", deliverables: "" },
                ],
              }))
            }
            className="inline-flex items-center gap-1 border border-white/15 px-3 py-1 text-xs hover:border-[#D7FF64]"
          >
            <Plus className="h-3.5 w-3.5" /> Tambah Fase
          </button>
        </div>

        <div className="space-y-3">
          {data.phases.map((ph) => (
            <div key={ph.id} className="grid grid-cols-1 gap-3 border border-white/10 bg-[#101216] p-3 sm:grid-cols-12">
              <input
                value={ph.name}
                onChange={(e) => updatePhase(ph.id, { name: e.target.value })}
                placeholder="Nama Fase"
                className="border border-white/15 bg-[#14181E] px-2.5 py-2 text-xs text-white sm:col-span-4"
              />
              <input
                value={ph.duration}
                onChange={(e) => updatePhase(ph.id, { duration: e.target.value })}
                placeholder="Durasi"
                className="border border-white/15 bg-[#14181E] px-2.5 py-2 text-xs text-white sm:col-span-2"
              />
              <input
                value={ph.deliverables}
                onChange={(e) => updatePhase(ph.id, { deliverables: e.target.value })}
                placeholder="Deliverables"
                className="border border-white/15 bg-[#14181E] px-2.5 py-2 text-xs text-white sm:col-span-5"
              />
              <button
                type="button"
                onClick={() => setData((prev) => ({ ...prev, phases: prev.phases.filter((x) => x.id !== ph.id) }))}
                className="flex items-center justify-center border border-white/15 text-[#8C9BAA] hover:border-red-400 hover:text-red-300 sm:col-span-1"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 04. RAB / Cost Items */}
      <section className="space-y-4 border border-white/10 bg-[#14181E] p-6 text-sm">
        <div className="flex items-center justify-between">
          <h2 className="font-mono text-xs uppercase tracking-wider text-[#D7FF64]">
            04 // Rincian Investasi (RAB)
          </h2>
          <button
            type="button"
            onClick={() =>
              setData((prev) => ({
                ...prev,
                costItems: [
                  ...prev.costItems,
                  { id: String(Date.now()), name: "Modul Tambahan", description: "", qty: 1, unitPrice: 3000000 },
                ],
              }))
            }
            className="inline-flex items-center gap-1 border border-white/15 px-3 py-1 text-xs hover:border-[#D7FF64]"
          >
            <Plus className="h-3.5 w-3.5" /> Tambah Item
          </button>
        </div>

        <div className="space-y-3">
          {data.costItems.map((item) => (
            <div key={item.id} className="grid grid-cols-1 gap-3 border border-white/10 bg-[#101216] p-3 sm:grid-cols-12">
              <div className="space-y-2 sm:col-span-6">
                <input
                  value={item.name}
                  onChange={(e) => updateCostItem(item.id, { name: e.target.value })}
                  placeholder="Nama Modul / Layanan"
                  className="w-full border border-white/15 bg-[#14181E] px-2.5 py-2 text-xs font-medium text-white"
                />
                <input
                  value={item.description}
                  onChange={(e) => updateCostItem(item.id, { description: e.target.value })}
                  placeholder="Deskripsi singkat (opsional)"
                  className="w-full border border-white/15 bg-[#14181E] px-2.5 py-1.5 text-xs text-[#CFD5DB]"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-[0.65rem] text-[#8C9BAA]">Qty</label>
                <input
                  type="number"
                  min={1}
                  value={item.qty}
                  onChange={(e) => updateCostItem(item.id, { qty: Number(e.target.value) })}
                  className="mt-1 w-full border border-white/15 bg-[#14181E] px-2.5 py-2 text-xs text-white"
                />
              </div>
              <div className="sm:col-span-3">
                <label className="block text-[0.65rem] text-[#8C9BAA]">Harga Satuan (Rp)</label>
                <input
                  type="number"
                  min={0}
                  step={500000}
                  value={item.unitPrice}
                  onChange={(e) => updateCostItem(item.id, { unitPrice: Number(e.target.value) })}
                  className="mt-1 w-full border border-white/15 bg-[#14181E] px-2.5 py-2 text-xs text-white"
                />
              </div>
              <button
                type="button"
                onClick={() => setData((prev) => ({ ...prev, costItems: prev.costItems.filter((x) => x.id !== item.id) }))}
                className="flex items-center justify-center border border-white/15 text-[#8C9BAA] hover:border-red-400 hover:text-red-300 sm:col-span-1"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Summary & Tax Controls */}
        <div className="grid grid-cols-1 gap-4 border-t border-white/10 pt-4 sm:grid-cols-2 sm:items-end">
          <div className="space-y-3">
            <div>
              <label className="block text-xs text-[#8C9BAA]">Diskon (Rp, opsional)</label>
              <input
                type="number"
                min={0}
                step={500000}
                value={data.discountAmount}
                onChange={(e) => setData({ ...data, discountAmount: Number(e.target.value) })}
                className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white"
              />
            </div>
            <label className="flex cursor-pointer items-center gap-2 text-xs text-[#CFD5DB]">
              <input
                type="checkbox"
                checked={data.includePpn}
                onChange={(e) => setData({ ...data, includePpn: e.target.checked })}
                className="accent-[#D7FF64]"
              />
              <span>Tambahkan PPN 11%</span>
            </label>
          </div>

          <div className="border border-[#D7FF64]/40 bg-[#101216] p-4 text-right">
            <div className="text-xs text-[#8C9BAA]">
              Subtotal: Rp {totals.subtotal.toLocaleString("id-ID")}
            </div>
            {data.includePpn && (
              <div className="text-xs text-[#8C9BAA]">
                PPN 11%: Rp {totals.ppn.toLocaleString("id-ID")}
              </div>
            )}
            <div className="font-editorial mt-1 text-2xl font-bold text-[#D7FF64]">
              Total: Rp {totals.grandTotal.toLocaleString("id-ID")}
            </div>
          </div>
        </div>
      </section>

      {/* 05. Terms & Signer */}
      <section className="space-y-4 border border-white/10 bg-[#14181E] p-6 text-sm">
        <h2 className="font-mono text-xs uppercase tracking-wider text-[#D7FF64]">
          05 // Termin Pembayaran, Garansi &amp; Penandatangan
        </h2>
        <div>
          <label className="block text-xs text-[#8C9BAA]">Termin Pembayaran (1 baris = 1 poin)</label>
          <textarea
            rows={3}
            value={data.paymentTerms.join("\n")}
            onChange={(e) => setData({ ...data, paymentTerms: e.target.value.split("\n") })}
            className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white"
          />
        </div>
        <div>
          <label className="block text-xs text-[#8C9BAA]">Catatan Garansi &amp; Maintenance</label>
          <input value={data.warrantyNote} onChange={(e) => setData({ ...data, warrantyNote: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs text-[#8C9BAA]">Nama Penandatangan (Vinslab)</label>
            <input value={data.signerName} onChange={(e) => setData({ ...data, signerName: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
          </div>
          <div>
            <label className="block text-xs text-[#8C9BAA]">Jabatan Penandatangan</label>
            <input value={data.signerTitle} onChange={(e) => setData({ ...data, signerTitle: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
          </div>
        </div>
      </section>

      <AdminToast message={toast?.msg || null} type={toast?.type} onClose={() => setToast(null)} />
    </div>
  );
}
