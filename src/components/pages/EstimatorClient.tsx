"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Calculator,
  Check,
  Clock,
  Download,
  Info,
  MessageSquare,
  Users,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import {
  calculateEstimate,
  ESTIMATOR_FEATURES,
  ESTIMATOR_PLATFORMS,
  ESTIMATOR_SCALES,
  ESTIMATOR_SPEEDS,
} from "@/data/estimator";
import { SITE_CONFIG } from "@/data/site";

export function EstimatorClient() {
  const { locale, t, navigateToContactWithPrefill } = useApp();
  const [platformId, setPlatformId] = useState("web-app");
  const [featureIds, setFeatureIds] = useState<string[]>(["rbac-audit", "dashboard-export"]);
  const [scaleId, setScaleId] = useState("growth");
  const [speedId, setSpeedId] = useState("normal");
  const [exportingPdf, setExportingPdf] = useState(false);

  const toggleFeature = (id: string) => {
    setFeatureIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const est = useMemo(
    () => calculateEstimate({ platformId, featureIds, scaleId, speedId }),
    [platformId, featureIds, scaleId, speedId]
  );

  const priceDisplay =
    locale === "id"
      ? `Mulai dari Rp ${est.minIdr} Jt`
      : `Starting from IDR ${est.minIdr}M (~$${est.minUsdK}k)`;

  const durationDisplay =
    locale === "id"
      ? `${est.minWeeks} – ${est.maxWeeks} Minggu`
      : `${est.minWeeks} – ${est.maxWeeks} Weeks`;

  const buildSummaryText = () => {
    const featList =
      est.features.length > 0
        ? est.features.map((f) => `- ${t(f.label)}`).join("\n")
        : locale === "id"
        ? "- Fitur inti standar"
        : "- Standard core features";

    if (locale === "id") {
      return [
        `Halo Tim Vinlabs, saya baru saja menghitung estimasi proyek di vinlabs.id:`,
        ``,
        `Platform: ${t(est.platform.label)}`,
        `Skala: ${t(est.scale.label)}`,
        `Kecepatan: ${t(est.speed.label)}`,
        `Fitur Tambahan:`,
        featList,
        ``,
        `Estimasi Indikatif: ${priceDisplay}`,
        `Perkiraan Durasi: ${durationDisplay}`,
        ``,
        `Saya ingin mendiskusikan kebutuhan detail & meminta proposal resmi.`,
      ].join("\n");
    }
    return [
      `Hello Vinlabs Team, I generated a project estimate on vinlabs.id:`,
      ``,
      `Platform: ${t(est.platform.label)}`,
      `Scale: ${t(est.scale.label)}`,
      `Delivery Speed: ${t(est.speed.label)}`,
      `Selected Modules:`,
      featList,
      ``,
      `Indicative Investment: ${priceDisplay}`,
      `Estimated Timeline: ${durationDisplay}`,
      ``,
      `I would like to discuss detailed scope and request a formal proposal.`,
    ].join("\n");
  };

  const handleWhatsApp = () => {
    const phone = SITE_CONFIG.whatsappNumber.replace(/[^\d]/g, "");
    if (!phone) return;
    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(buildSummaryText())}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleSendToContact = () => {
    navigateToContactWithPrefill({
      source: "solution-explorer",
      category: est.platform.label.en,
      description: buildSummaryText(),
    });
  };

  const handleDownloadPdf = async () => {
    setExportingPdf(true);
    try {
      const { jsPDF } = await import("jspdf");
      const doc = new jsPDF({ unit: "pt", format: "a4" });
      const margin = 44;
      const pageWidth = doc.internal.pageSize.getWidth(); // 595.28
      const pageHeight = doc.internal.pageSize.getHeight(); // 841.89
      const contentWidth = pageWidth - margin * 2;
      const docNumber = `EST-${new Date().getFullYear()}-${String(Date.now()).slice(-4)}`;
      const todayStr = new Date().toLocaleDateString(locale === "id" ? "id-ID" : "en-US", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      });

      // Soft warm paper background
      doc.setFillColor(250, 250, 248);
      doc.rect(0, 0, pageWidth, pageHeight, "F");

      // 1. Executive Dark Header Band
      doc.setFillColor(16, 18, 22);
      doc.rect(0, 0, pageWidth, 118, "F");
      // Electric Lime top accent bar
      doc.setFillColor(215, 255, 100);
      doc.rect(0, 0, pageWidth, 5, "F");

      // Geometric V Logo Box
      doc.setDrawColor(70, 78, 88);
      doc.setLineWidth(1);
      doc.rect(margin, 28, 34, 34);
      doc.setTextColor(215, 255, 100);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(18);
      doc.text("V", margin + 11, 51);

      // Brand Name & Subtitle
      doc.setTextColor(242, 243, 238);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(16);
      doc.text("VINLABS TEKNOLOGI INDONESIA", margin + 46, 44);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      doc.setTextColor(140, 155, 170);
      doc.text("DIGITAL TECHNOLOGY & SOFTWARE ENGINEERING  |  SURABAYA, INDONESIA", margin + 46, 59);

      // Right Metadata (Doc Ref & Date)
      doc.setTextColor(215, 255, 100);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.5);
      doc.text(docNumber, pageWidth - margin, 42, { align: "right" });
      doc.setTextColor(180, 190, 200);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      doc.text(todayStr, pageWidth - margin, 56, { align: "right" });

      // Document Title Banner inside Header
      doc.setDrawColor(40, 48, 58);
      doc.line(margin, 76, pageWidth - margin, 76);
      doc.setTextColor(242, 243, 238);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.text(
        locale === "id"
          ? "RINGKASAN ESTIMASI BIAYA & WAKTU PROYEK DIGITAL (INDIKATIF)"
          : "INDICATIVE DIGITAL PROJECT COST & TIMELINE BRIEF",
        margin,
        98
      );

      // 2. Executive KPI Summary Cards (3 columns)
      let y = 138;
      const gap = 12;
      const cardW = (contentWidth - gap * 2) / 3;
      const cardH = 74;

      // Card 1: Investment (Dark highlight card)
      doc.setFillColor(28, 34, 41);
      doc.rect(margin, y, cardW, cardH, "F");
      doc.setFillColor(215, 255, 100);
      doc.rect(margin, y, 4, cardH, "F");
      doc.setTextColor(180, 190, 200);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.5);
      doc.text(locale === "id" ? "ESTIMASI INVESTASI AWAL" : "STARTING INVESTMENT", margin + 14, y + 20);
      doc.setTextColor(215, 255, 100);
      doc.setFontSize(14);
      doc.text(priceDisplay, margin + 14, y + 43);
      doc.setTextColor(140, 155, 170);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.5);
      doc.text(locale === "id" ? "Standar Surabaya, Indonesia" : "Surabaya, Indonesia Baseline", margin + 14, y + 60);

      // Card 2: Timeline
      const c2x = margin + cardW + gap;
      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(220, 224, 228);
      doc.rect(c2x, y, cardW, cardH, "FD");
      doc.setTextColor(100, 112, 124);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.5);
      doc.text(locale === "id" ? "PERKIRAAN DURASI" : "ESTIMATED TIMELINE", c2x + 14, y + 20);
      doc.setTextColor(16, 18, 22);
      doc.setFontSize(14);
      doc.text(durationDisplay, c2x + 14, y + 43);
      doc.setTextColor(100, 112, 124);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.5);
      doc.text(t(est.speed.label), c2x + 14, y + 60);

      // Card 3: Modules & Scale
      const c3x = c2x + cardW + gap;
      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(220, 224, 228);
      doc.rect(c3x, y, cardW, cardH, "FD");
      doc.setTextColor(100, 112, 124);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.5);
      doc.text(locale === "id" ? "CAKUPAN MODUL" : "SCOPE MODULES", c3x + 14, y + 20);
      doc.setTextColor(16, 18, 22);
      doc.setFontSize(14);
      doc.text(`${est.features.length + 1} ${locale === "id" ? "Komponen" : "Components"}`, c3x + 14, y + 43);
      doc.setTextColor(100, 112, 124);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.5);
      doc.text(t(est.scale.label), c3x + 14, y + 60);

      // 3. Project Configuration Table
      y += cardH + 26;
      doc.setTextColor(16, 18, 22);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.text(locale === "id" ? "01 // SPESIFIKASI KONFIGURASI PROYEK" : "01 // PROJECT CONFIGURATION", margin, y);
      y += 10;

      const configRows: [string, string][] = [
        [locale === "id" ? "Jenis Platform / Sistem" : "Platform Type", t(est.platform.label)],
        [locale === "id" ? "Skala & Kompleksitas" : "Scale & Complexity", t(est.scale.label)],
        [locale === "id" ? "Kecepatan Pengerjaan" : "Delivery Speed", t(est.speed.label)],
        [locale === "id" ? "Rekomendasi Tim" : "Recommended Team", t(est.platform.teamSummary)],
      ];

      doc.setDrawColor(220, 224, 228);
      configRows.forEach(([label, val], idx) => {
        const rowH = 26;
        doc.setFillColor(idx % 2 === 0 ? 255 : 244, idx % 2 === 0 ? 255 : 246, idx % 2 === 0 ? 255 : 244);
        doc.rect(margin, y, contentWidth, rowH, "FD");
        doc.setFont("helvetica", "bold");
        doc.setFontSize(8.5);
        doc.setTextColor(82, 96, 109);
        doc.text(label, margin + 12, y + 16);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(16, 18, 22);
        doc.text(val, margin + 165, y + 16);
        y += rowH;
      });

      // 4. Selected Modules & Features Table
      y += 24;
      doc.setTextColor(16, 18, 22);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(10);
      doc.text(locale === "id" ? "02 // MODUL & FITUR YANG DIPILIH" : "02 // SELECTED MODULES & FEATURES", margin, y);
      y += 10;

      // Table Header
      doc.setFillColor(28, 34, 41);
      doc.rect(margin, y, contentWidth, 24, "F");
      doc.setTextColor(242, 243, 238);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8);
      doc.text(locale === "id" ? "MODUL" : "MODULE", margin + 12, y + 15);
      doc.text(locale === "id" ? "DESKRIPSI RINGKAS" : "SUMMARY", margin + 210, y + 15);
      doc.text("STATUS", pageWidth - margin - 12, y + 15, { align: "right" });
      y += 24;

      const moduleList = [
        {
          name: t(est.platform.label),
          desc: t(est.platform.description),
        },
        ...est.features.map((f) => ({
          name: t(f.label),
          desc: t(f.detail),
        })),
      ];

      moduleList.forEach((mod, idx) => {
        const descLines = doc.splitTextToSize(mod.desc, contentWidth - 285);
        const rowH = Math.max(26, descLines.length * 11 + 14);
        doc.setFillColor(idx % 2 === 0 ? 255 : 244, idx % 2 === 0 ? 255 : 246, idx % 2 === 0 ? 255 : 244);
        doc.setDrawColor(225, 228, 232);
        doc.rect(margin, y, contentWidth, rowH, "FD");

        doc.setFont("helvetica", "bold");
        doc.setFontSize(8.5);
        doc.setTextColor(16, 18, 22);
        doc.text(doc.splitTextToSize(mod.name, 190), margin + 12, y + 15);

        doc.setFont("helvetica", "normal");
        doc.setFontSize(8);
        doc.setTextColor(82, 96, 109);
        doc.text(descLines, margin + 210, y + 15);

        doc.setFont("helvetica", "bold");
        doc.setFontSize(7.5);
        doc.setTextColor(58, 107, 0);
        doc.text("INCLUDED", pageWidth - margin - 12, y + 15, { align: "right" });

        y += rowH;
      });

      // 5. Delivery Roadmap (3 Phases)
      y += 24;
      if (y < 640) {
        doc.setTextColor(16, 18, 22);
        doc.setFont("helvetica", "bold");
        doc.setFontSize(10);
        doc.text(locale === "id" ? "03 // TAHAPAN PELAKSANAAN STANDAR VINLABS" : "03 // STANDARD DELIVERY PHASES", margin, y);
        y += 12;

        const phases = [
          {
            num: "PHASE 01",
            title: locale === "id" ? "Discovery & UI/UX" : "Discovery & UI/UX",
            desc:
              locale === "id"
                ? "Pemetaan alur bisnis, desain database, prototipe UI/UX, & spesifikasi teknis."
                : "Workflow mapping, database schema, UI/UX prototypes & technical blueprint.",
          },
          {
            num: "PHASE 02",
            title: locale === "id" ? "Core Engineering" : "Core Engineering",
            desc:
              locale === "id"
                ? "Pengembangan modul inti, integrasi API, keamanan akses, & demo sprint berkala."
                : "Core module build, API integration, access security & iterative sprint demos.",
          },
          {
            num: "PHASE 03",
            title: locale === "id" ? "QA, Deploy & Handover" : "QA, Deploy & Handover",
            desc:
              locale === "id"
                ? "Pengujian menyeluruh, deployment produksi, pelatihan tim, & dokumentasi."
                : "End-to-end QA, production rollout, team training & operational handover.",
          },
        ];

        phases.forEach((ph, idx) => {
          const px = margin + idx * (cardW + gap);
          doc.setFillColor(255, 255, 255);
          doc.setDrawColor(220, 224, 228);
          doc.rect(px, y, cardW, 76, "FD");
          doc.setFillColor(16, 18, 22);
          doc.rect(px, y, cardW, 4, "F");

          doc.setFont("helvetica", "bold");
          doc.setFontSize(7.5);
          doc.setTextColor(76, 107, 0);
          doc.text(ph.num, px + 10, y + 18);

          doc.setFontSize(9);
          doc.setTextColor(16, 18, 22);
          doc.text(ph.title, px + 10, y + 32);

          doc.setFont("helvetica", "normal");
          doc.setFontSize(7.5);
          doc.setTextColor(90, 102, 114);
          doc.text(doc.splitTextToSize(ph.desc, cardW - 20), px + 10, y + 46);
        });
      }

      // 6. Corporate Footer & Transparency Disclaimer
      const footerY = pageHeight - 86;
      doc.setFillColor(16, 18, 22);
      doc.rect(0, footerY, pageWidth, 86, "F");
      doc.setFillColor(215, 255, 100);
      doc.rect(0, footerY, pageWidth, 2, "F");

      doc.setTextColor(242, 243, 238);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.5);
      doc.text("VINLABS TEKNOLOGI INDONESIA  ·  https://vinlabs-one.vercel.app", margin, footerY + 22);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8);
      doc.setTextColor(215, 255, 100);
      doc.text("WhatsApp: +62 895-6380-40894   |   Email: pradita312@gmail.com   |   Surabaya, East Java", margin, footerY + 36);

      doc.setFontSize(7.3);
      doc.setTextColor(140, 155, 170);
      const note =
        locale === "id"
          ? "Catatan Transparansi: Dokumen ini merupakan estimasi indikatif awal berdasarkan konfigurasi yang dipilih dan bukan penawaran harga mengikat. Nilai final & jadwal rinci ditetapkan setelah sesi technical discovery bersama tim Vinlabs."
          : "Transparency Notice: This document is a preliminary indicative estimate based on selected modules and does not constitute a binding quote. Final scope and pricing are confirmed following technical discovery.";
      doc.text(doc.splitTextToSize(note, contentWidth), margin, footerY + 54);

      doc.save(`vinlabs-estimate-${docNumber.toLowerCase()}.pdf`);
    } finally {
      setExportingPdf(false);
    }
  };

  return (
    <div className="min-h-screen bg-tech-grid pt-32 pb-24">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-fg-muted transition-colors hover:text-fg-primary"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{locale === "id" ? "Kembali ke Beranda" : "Back to Home"}</span>
        </Link>

        {/* Header */}
        <div className="mt-8 grid grid-cols-1 gap-8 border-b border-border-subtle pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent">
              <Calculator className="h-3.5 w-3.5" />
              <span>
                {locale === "id"
                  ? "KALKULATOR ESTIMASI PROYEK DIGITAL"
                  : "DIGITAL PROJECT COST & TIMELINE ESTIMATOR"}
              </span>
            </p>
            <h1 className="font-editorial mt-3 text-4xl font-semibold leading-[1.06] text-fg-primary sm:text-5xl lg:text-6xl">
              {locale === "id"
                ? "Hitung estimasi biaya & waktu pembuatan sistem Anda."
                : "Estimate your software investment and delivery timeline."}
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-sm leading-relaxed text-fg-muted">
              {locale === "id"
                ? "Pilih jenis platform, modul fitur, skala pengguna, dan target waktu untuk mendapatkan perkiraan anggaran & jadwal pengerjaan secara transparan."
                : "Configure your target platform, modules, scale, and speed to get a transparent indicative investment and timeline breakdown."}
            </p>
          </div>
        </div>

        {/* Main 2-Column Interactive Workspace */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Configurator */}
          <div className="space-y-10 lg:col-span-7">
            {/* Step 1: Platform */}
            <section className="border border-border-subtle bg-bg-primary p-6 sm:p-8">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                {"01 //"} {locale === "id" ? "PILIH JENIS PLATFORM / SISTEM" : "SELECT PLATFORM TYPE"}
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-3">
                {ESTIMATOR_PLATFORMS.map((p) => {
                  const selected = platformId === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setPlatformId(p.id)}
                      className={`flex items-start justify-between gap-4 border p-4 text-left transition-colors ${
                        selected
                          ? "border-[#D7FF64] bg-bg-surface"
                          : "border-border-subtle bg-bg-primary hover:border-border-strong"
                      }`}
                    >
                      <div>
                        <div className="font-editorial text-base font-semibold text-fg-primary">
                          {t(p.label)}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-fg-muted">
                          {t(p.description)}
                        </p>
                      </div>
                      <span
                        className={`mt-1 h-3 w-3 shrink-0 border ${
                          selected ? "border-[#D7FF64] bg-[#D7FF64]" : "border-border-strong"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Step 2: Features */}
            <section className="border border-border-subtle bg-bg-primary p-6 sm:p-8">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                {"02 //"} {locale === "id" ? "MODUL & FITUR TAMBAHAN (PILIH BEBERAPA)" : "ADDITIONAL MODULES (SELECT MULTIPLE)"}
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {ESTIMATOR_FEATURES.map((f) => {
                  const checked = featureIds.includes(f.id);
                  return (
                    <button
                      key={f.id}
                      type="button"
                      aria-pressed={checked}
                      onClick={() => toggleFeature(f.id)}
                      className={`flex items-start gap-3 border p-4 text-left transition-colors ${
                        checked
                          ? "border-[#D7FF64] bg-bg-surface"
                          : "border-border-subtle bg-bg-primary hover:border-border-strong"
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border ${
                          checked ? "badge-lime border-[#D7FF64]" : "border-border-strong"
                        }`}
                      >
                        {checked && <Check className="h-3 w-3 stroke-[3]" />}
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-fg-primary">{t(f.label)}</div>
                        <p className="mt-1 text-xs leading-relaxed text-fg-muted">{t(f.detail)}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Step 3 & 4: Scale & Speed */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <section className="border border-border-subtle bg-bg-primary p-6">
                <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                  {"03 //"} {locale === "id" ? "SKALA & KOMPLEKSITAS" : "SCALE & COMPLEXITY"}
                </h2>
                <div className="mt-4 space-y-2.5">
                  {ESTIMATOR_SCALES.map((s) => {
                    const selected = scaleId === s.id;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setScaleId(s.id)}
                        className={`w-full border p-3.5 text-left transition-colors ${
                          selected
                            ? "border-[#D7FF64] bg-bg-surface"
                            : "border-border-subtle bg-bg-primary hover:border-border-strong"
                        }`}
                      >
                        <div className="text-sm font-semibold text-fg-primary">{t(s.label)}</div>
                        <div className="mt-1 text-xs text-fg-muted">{t(s.detail)}</div>
                      </button>
                    );
                  })}
                </div>
              </section>

              <section className="border border-border-subtle bg-bg-primary p-6">
                <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                  {"04 //"} {locale === "id" ? "KECEPATAN PENGERJAAN" : "DELIVERY SPEED"}
                </h2>
                <div className="mt-4 space-y-2.5">
                  {ESTIMATOR_SPEEDS.map((sp) => {
                    const selected = speedId === sp.id;
                    return (
                      <button
                        key={sp.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setSpeedId(sp.id)}
                        className={`w-full border p-3.5 text-left transition-colors ${
                          selected
                            ? "border-[#D7FF64] bg-bg-surface"
                            : "border-border-subtle bg-bg-primary hover:border-border-strong"
                        }`}
                      >
                        <div className="text-sm font-semibold text-fg-primary">{t(sp.label)}</div>
                        <div className="mt-1 text-xs text-fg-muted">{t(sp.detail)}</div>
                      </button>
                    );
                  })}
                </div>
              </section>
            </div>
          </div>

          {/* Right Sticky Live Estimate Summary */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 border border-border-strong bg-bg-surface/65 p-6 backdrop-blur-md sm:p-8">
              <div className="flex items-center justify-between border-b border-border-subtle pb-4">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                  {locale === "id" ? "ESTIMASI INDIKATIF" : "INDICATIVE ESTIMATE"}
                </span>
                <span className="font-mono text-[0.68rem] text-fg-muted">LIVE CALCULATION</span>
              </div>

              <div className="mt-6">
                <span className="block font-mono text-xs text-fg-muted">
                  {locale === "id"
                    ? "Estimasi Investasi Awal (Standar Surabaya)"
                    : "Starting Investment Estimate (Surabaya, ID)"}
                </span>
                <div className="font-editorial mt-2 text-3xl font-bold text-fg-primary sm:text-4xl">
                  {priceDisplay}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="border border-border-subtle bg-bg-primary/80 p-4">
                  <div className="flex items-center gap-2 font-mono text-[0.68rem] uppercase text-fg-muted">
                    <Clock className="h-3.5 w-3.5 text-accent" />
                    <span>{locale === "id" ? "Perkiraan Durasi" : "Est. Timeline"}</span>
                  </div>
                  <div className="font-editorial mt-1.5 text-lg font-semibold text-fg-primary">
                    {durationDisplay}
                  </div>
                </div>
                <div className="border border-border-subtle bg-bg-primary/80 p-4">
                  <div className="flex items-center gap-2 font-mono text-[0.68rem] uppercase text-fg-muted">
                    <Users className="h-3.5 w-3.5 text-accent" />
                    <span>{locale === "id" ? "Modul Dipilih" : "Selected Modules"}</span>
                  </div>
                  <div className="font-editorial mt-1.5 text-lg font-semibold text-fg-primary">
                    {est.features.length + 1} {locale === "id" ? "Komponen" : "Components"}
                  </div>
                </div>
              </div>

              <div className="mt-5 border border-border-subtle bg-bg-primary/70 p-4 text-xs">
                <span className="block font-mono text-[0.66rem] uppercase tracking-wider text-fg-muted">
                  {locale === "id" ? "Rekomendasi Komposisi Tim" : "Recommended Team"}
                </span>
                <div className="mt-1.5 font-medium text-fg-primary">
                  {t(est.platform.teamSummary)}
                </div>
              </div>

              <div className="mt-6 flex items-start gap-2.5 border border-border-subtle bg-bg-primary/60 p-3.5 text-[0.72rem] leading-relaxed text-fg-muted">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>
                  {locale === "id"
                    ? "Estimasi ini bersifat indikatif untuk membantu perencanaan anggaran awal. Penawaran resmi ditetapkan setelah sesi technical discovery."
                    : "This is an indicative planning estimate, not a binding quote. Final scope and pricing are confirmed after technical discovery."}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="mt-7 space-y-3">
                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="badge-lime inline-flex w-full items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold transition-opacity hover:opacity-90"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>
                    {locale === "id"
                      ? "Kirim Estimasi ke WhatsApp"
                      : "Send Estimate via WhatsApp"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleSendToContact}
                  className="inline-flex w-full items-center justify-center gap-2 border border-border-strong bg-bg-primary px-5 py-3 text-sm font-medium text-fg-primary transition-colors hover:border-[#D7FF64]"
                >
                  <span>
                    {locale === "id"
                      ? "Minta Proposal Resmi (Formulir)"
                      : "Request Formal Proposal"}
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  disabled={exportingPdf}
                  className="inline-flex w-full items-center justify-center gap-2 border border-border-subtle bg-bg-surface/40 px-5 py-2.5 font-mono text-xs text-fg-secondary transition-colors hover:border-border-strong hover:text-fg-primary disabled:opacity-50"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>
                    {exportingPdf
                      ? locale === "id"
                        ? "Menyiapkan PDF..."
                        : "Generating PDF..."
                      : locale === "id"
                      ? "Unduh Ringkasan PDF"
                      : "Download Estimate PDF"}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
