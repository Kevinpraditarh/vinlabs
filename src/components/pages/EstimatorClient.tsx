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
      const margin = 48;
      const pageWidth = doc.internal.pageSize.getWidth();
      const maxWidth = pageWidth - margin * 2;

      doc.setFillColor(16, 18, 22);
      doc.rect(0, 0, pageWidth, 108, "F");
      doc.setFillColor(215, 255, 100);
      doc.rect(margin, 32, 28, 4, "F");
      doc.setTextColor(242, 243, 238);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(18);
      doc.text("VINLABS TEKNOLOGI INDONESIA", margin, 58);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.setTextColor(140, 155, 170);
      doc.text(
        locale === "id"
          ? "Ringkasan Estimasi Biaya & Waktu Proyek (Indikatif)"
          : "Indicative Project Cost & Timeline Estimate",
        margin,
        78
      );
      doc.text(new Date().toLocaleDateString(locale === "id" ? "id-ID" : "en-US"), pageWidth - margin, 78, {
        align: "right",
      });

      let y = 145;
      doc.setTextColor(16, 18, 22);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(22);
      doc.text(priceDisplay, margin, y);
      y += 22;
      doc.setFontSize(12);
      doc.setTextColor(82, 96, 109);
      doc.text(`${locale === "id" ? "Perkiraan Durasi" : "Estimated Timeline"}: ${durationDisplay}`, margin, y);
      y += 30;

      doc.setTextColor(16, 18, 22);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.text(locale === "id" ? "KONFIGURASI PROYEK" : "PROJECT CONFIGURATION", margin, y);
      y += 18;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.text(`Platform: ${t(est.platform.label)}`, margin, y);
      y += 16;
      doc.text(`${locale === "id" ? "Skala" : "Scale"}: ${t(est.scale.label)}`, margin, y);
      y += 16;
      doc.text(`${locale === "id" ? "Kecepatan" : "Speed"}: ${t(est.speed.label)}`, margin, y);
      y += 16;
      doc.text(`${locale === "id" ? "Tim Rekomendasi" : "Suggested Team"}: ${t(est.platform.teamSummary)}`, margin, y);
      y += 28;

      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.text(locale === "id" ? "MODUL & FITUR DIPILIH" : "SELECTED MODULES", margin, y);
      y += 18;
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      if (est.features.length === 0) {
        doc.text(locale === "id" ? "• Modul inti standar" : "• Standard core modules", margin, y);
        y += 16;
      } else {
        for (const f of est.features) {
          doc.text(`• ${t(f.label)}`, margin, y);
          y += 16;
        }
      }

      doc.setDrawColor(200, 204, 208);
      doc.line(margin, 750, pageWidth - margin, 750);
      doc.setFontSize(8.5);
      doc.setTextColor(100, 112, 124);
      const note =
        locale === "id"
          ? "Catatan: Angka di atas merupakan estimasi indikatif awal berdasarkan konfigurasi yang dipilih dan bukan penawaran mengikat. Nilai final ditetapkan setelah sesi technical discovery."
          : "Note: Figures above are indicative preliminary estimates based on selected scope and do not constitute a binding quote. Final pricing is confirmed after technical discovery.";
      doc.text(doc.splitTextToSize(note, maxWidth), margin, 766);

      doc.save("vinlabs-project-estimate.pdf");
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
