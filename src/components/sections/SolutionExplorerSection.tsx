"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, Check, Info, MessageSquare, SlidersHorizontal } from "lucide-react";
import { useApp } from "@/context/AppContext";
import {
  buildSolutionRecommendation,
  EXPLORER_CHALLENGES,
  EXPLORER_INDUSTRIES,
  EXPLORER_REQUIREMENTS,
  EXPLORER_SOLUTIONS,
} from "@/data/solution-explorer";
import { SITE_CONFIG } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";

export function SolutionExplorerSection() {
  const { locale, t, navigateToContactWithPrefill } = useApp();
  const [industryId, setIndustryId] = useState<string>(EXPLORER_INDUSTRIES[0].id);
  const [challengeId, setChallengeId] = useState<string>(EXPLORER_CHALLENGES[0].id);
  const [solutionId, setSolutionId] = useState<string>(EXPLORER_SOLUTIONS[0].id);
  const [requirementIds, setRequirementIds] = useState<string[]>([
    "rbac-security",
    "analytics-reporting",
  ]);
  const [waNotice, setWaNotice] = useState(false);

  const toggleRequirement = (id: string) => {
    setRequirementIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const recommendation = useMemo(
    () =>
      buildSolutionRecommendation({
        industryId,
        challengeId,
        solutionId,
        requirementIds,
      }),
    [industryId, challengeId, solutionId, requirementIds]
  );

  const selectedIndustry = EXPLORER_INDUSTRIES.find((i) => i.id === industryId);
  const selectedChallenge = EXPLORER_CHALLENGES.find((c) => c.id === challengeId);
  const selectedSolution = EXPLORER_SOLUTIONS.find((s) => s.id === solutionId);
  const selectedReqs = EXPLORER_REQUIREMENTS.filter((r) => requirementIds.includes(r.id));

  const buildSummaryText = () => {
    const industryText = selectedIndustry ? t(selectedIndustry.label) : industryId;
    const challengeText = selectedChallenge ? t(selectedChallenge.label) : challengeId;
    const solutionText = selectedSolution ? t(selectedSolution.label) : solutionId;
    const reqsText =
      selectedReqs.length > 0
        ? selectedReqs.map((r) => t(r.label)).join(", ")
        : locale === "id"
        ? "Belum dipilih"
        : "None selected";

    if (locale === "id") {
      return [
        `[Konfigurasi Solution Explorer — vinslab.my.id]`,
        `Industri: ${industryText}`,
        `Tantangan Utama: ${challengeText}`,
        `Target Solusi: ${solutionText}`,
        `Kebutuhan Kunci: ${reqsText}`,
        `Rekomendasi Arsitektur: ${t(recommendation.title)}`,
      ].join("\n");
    }
    return [
      `[Solution Explorer Brief — vinslab.my.id]`,
      `Industry: ${industryText}`,
      `Primary Challenge: ${challengeText}`,
      `Target Solution: ${solutionText}`,
      `Key Requirements: ${reqsText}`,
      `Recommended Architecture: ${t(recommendation.title)}`,
    ].join("\n");
  };

  const handleSendToContact = () => {
    navigateToContactWithPrefill({
      source: "solution-explorer",
      industry: selectedIndustry ? t(selectedIndustry.label) : "",
      category: recommendation.suggestedCategory,
      description: buildSummaryText(),
    });
  };

  const handleWhatsApp = () => {
    const phone = SITE_CONFIG.whatsappNumber.replace(/[^\d]/g, "");
    if (!phone) {
      setWaNotice(true);
      return;
    }
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(buildSummaryText())}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="solution-explorer" className="relative border-b border-border-subtle py-24 sm:py-32">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="grid grid-cols-1 gap-8 pb-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-fg-muted">
              {locale === "id"
                ? "04 // SOLUTION EXPLORER — RANCANG SOLUSI ANDA"
                : "04 // SOLUTION EXPLORER — BUILD YOUR SOLUTION"}
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-semibold leading-[1.08] text-fg-primary sm:text-5xl">
              {locale === "id"
                ? "Petakan tantangan bisnis Anda menjadi cetak biru solusi awal."
                : "Translate your operational priorities into a structured solution blueprint."}
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="flex items-start gap-3 border border-border-subtle bg-bg-surface/45 p-4 text-xs leading-relaxed text-fg-muted">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>
                {locale === "id"
                  ? "Mesin rekomendasi ini menggunakan matriks aturan arsitektur Vinlabs yang terkonfigurasi secara transparan (rule-based)—bukan simulasi AI palsu—untuk membantu Anda menyusun ruang lingkup diskusi awal."
                  : "This configurator runs on Vinlabs' transparent, configurable rule-based architecture matrix—not a simulated AI call—to help structure your initial scoping conversation."}
              </span>
            </div>
          </Reveal>
        </div>

        {/* Main Configurator + Live Blueprint Output */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Interactive Selector Controls */}
          <div className="space-y-8 border border-border-subtle bg-bg-primary p-6 sm:p-8 lg:col-span-6">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
              <SlidersHorizontal className="h-3.5 w-3.5 text-accent" />
              <span>{locale === "id" ? "KONFIGURASI KEBUTUHAN" : "CONFIGURE REQUIREMENTS"}</span>
            </div>

            {/* 1. Industry */}
            <div>
              <label
                htmlFor="explorer-industry"
                className="block font-mono text-xs uppercase tracking-[0.16em] text-fg-secondary"
              >
                01 // {locale === "id" ? "Sektor Industri Anda" : "Your Business Industry"}
              </label>
              <div id="explorer-industry" className="mt-3 grid grid-cols-2 gap-2">
                {EXPLORER_INDUSTRIES.map((item) => {
                  const selected = industryId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setIndustryId(item.id)}
                      className={`border px-3.5 py-2.5 text-left text-xs font-medium transition-colors sm:text-sm ${
                        selected
                          ? "badge-lime border-[#D7FF64] font-semibold"
                          : "border-border-subtle bg-bg-surface/35 text-fg-secondary hover:border-border-strong hover:text-fg-primary"
                      }`}
                    >
                      {t(item.label)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Current Challenge */}
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.16em] text-fg-secondary">
                02 // {locale === "id" ? "Tantangan Bisnis Saat Ini" : "Current Business Challenge"}
              </div>
              <div className="mt-3 space-y-2">
                {EXPLORER_CHALLENGES.map((item) => {
                  const selected = challengeId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setChallengeId(item.id)}
                      className={`flex w-full items-start justify-between gap-4 border p-3.5 text-left transition-colors ${
                        selected
                          ? "border-[#D7FF64] bg-bg-surface text-fg-primary"
                          : "border-border-subtle bg-bg-primary text-fg-secondary hover:border-border-strong"
                      }`}
                    >
                      <div>
                        <div className="text-sm font-semibold text-fg-primary">{t(item.label)}</div>
                        {item.description && (
                          <div className="mt-1 text-xs text-fg-muted">{t(item.description)}</div>
                        )}
                      </div>
                      <span
                        className={`mt-1 h-2.5 w-2.5 shrink-0 border ${
                          selected
                            ? "border-[#D7FF64] bg-[#D7FF64]"
                            : "border-border-strong bg-transparent"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Desired Digital Solution */}
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.16em] text-fg-secondary">
                03 // {locale === "id" ? "Solusi Digital yang Diinginkan" : "Desired Digital Solution"}
              </div>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {EXPLORER_SOLUTIONS.map((item) => {
                  const selected = solutionId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setSolutionId(item.id)}
                      className={`border px-3.5 py-3 text-left text-xs font-medium transition-colors sm:text-sm ${
                        selected
                          ? "border-[#D7FF64] bg-bg-surface text-fg-primary"
                          : "border-border-subtle bg-bg-primary text-fg-secondary hover:border-border-strong"
                      }`}
                    >
                      {t(item.label)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. Project Requirements (Multi-select) */}
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.16em] text-fg-secondary">
                04 // {locale === "id" ? "Kebutuhan Proyek Tambahan (Pilih Beberapa)" : "Project Requirements (Select Multiple)"}
              </div>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {EXPLORER_REQUIREMENTS.map((req) => {
                  const checked = requirementIds.includes(req.id);
                  return (
                    <button
                      key={req.id}
                      type="button"
                      aria-pressed={checked}
                      onClick={() => toggleRequirement(req.id)}
                      className={`flex items-center gap-2.5 border px-3.5 py-2.5 text-left text-xs transition-colors ${
                        checked
                          ? "border-[#D7FF64] bg-bg-surface text-fg-primary"
                          : "border-border-subtle bg-bg-primary text-fg-secondary hover:border-border-strong"
                      }`}
                    >
                      <span
                        className={`flex h-4 w-4 shrink-0 items-center justify-center border ${
                          checked ? "badge-lime border-[#D7FF64]" : "border-border-strong"
                        }`}
                      >
                        {checked && <Check className="h-3 w-3 stroke-[3]" />}
                      </span>
                      <span>{t(req.label)}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Live Recommendation Blueprint */}
          <div className="flex flex-col justify-between border border-border-subtle bg-bg-surface/45 p-6 sm:p-8 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-4">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                  {locale === "id" ? "REKOMENDASI ARSITEKTUR" : "RECOMMENDED BLUEPRINT"}
                </span>
                <span className="font-mono text-[0.7rem] text-fg-muted">
                  RULE-BASED MATRIX
                </span>
              </div>

              <h3 className="font-editorial mt-6 text-2xl font-semibold leading-tight text-fg-primary sm:text-3xl">
                {t(recommendation.title)}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-fg-secondary sm:text-base">
                {t(recommendation.summary)}
              </p>

              {/* Architectural Principle Note */}
              <div className="mt-6 border-l-2 border-[#D7FF64] bg-bg-primary/65 p-4 text-xs leading-relaxed text-fg-secondary sm:text-sm">
                <span className="block font-mono text-[0.68rem] uppercase tracking-[0.16em] text-fg-muted">
                  {locale === "id" ? "Catatan Pendekatan Teknis" : "Technical Approach Note"}
                </span>
                <span className="mt-1.5 block">{t(recommendation.architectureNote)}</span>
              </div>

              {/* Relevant Capabilities */}
              <div className="mt-7">
                <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
                  {locale === "id" ? "Kapabilitas Vinlabs yang Relevan" : "Relevant Capabilities"}
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {recommendation.capabilities.map((cap, idx) => (
                    <span
                      key={idx}
                      className="border border-border-strong bg-bg-primary/80 px-3 py-1.5 text-xs font-medium text-fg-primary"
                    >
                      {t(cap)}
                    </span>
                  ))}
                </div>
              </div>

              {/* Suggested Project Scope */}
              <div className="mt-7">
                <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
                  {locale === "id" ? "Saran Tahapan Ruang Lingkup" : "Suggested Project Scope"}
                </h4>
                <div className="mt-3 space-y-2.5">
                  {recommendation.suggestedScope.map((phase) => (
                    <div
                      key={phase.phase}
                      className="border border-border-subtle bg-bg-primary/70 p-3.5"
                    >
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-[0.7rem] text-accent">
                          {phase.phase}
                        </span>
                        <span className="text-sm font-semibold text-fg-primary">
                          {t(phase.label)}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-fg-muted">
                        {t(phase.detail)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Next Steps */}
              <div className="mt-7">
                <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
                  {locale === "id" ? "Langkah Selanjutnya" : "Recommended Next Steps"}
                </h4>
                <ol className="mt-3 space-y-2 text-xs leading-relaxed text-fg-secondary sm:text-sm">
                  {recommendation.nextSteps.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs text-fg-muted">0{idx + 1}.</span>
                      <span>{t(step)}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Action CTAs */}
            <div className="mt-8 border-t border-border-subtle pt-6">
              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={handleSendToContact}
                  className="badge-lime inline-flex flex-1 items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold transition-opacity hover:opacity-90"
                >
                  <span>
                    {locale === "id"
                      ? "Kirim Kebutuhan ke Formulir Konsultasi"
                      : "Request Consultation with This Brief"}
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="inline-flex items-center justify-center gap-2 border border-border-strong bg-bg-primary px-5 py-3.5 text-sm font-medium text-fg-primary transition-colors hover:border-[#D7FF64]"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>WhatsApp</span>
                </button>
              </div>

              {waNotice && (
                <p className="mt-3 border border-border-strong bg-bg-primary/90 p-3 text-xs text-fg-muted">
                  {locale === "id"
                    ? "Nomor WhatsApp resmi belum dikonfigurasi pada environment (NEXT_PUBLIC_WHATSAPP_NUMBER). Silakan gunakan tombol Formulir Konsultasi di samping untuk mengirim ringkasan kebutuhan Anda."
                    : "Official WhatsApp number is not yet configured in environment variables (NEXT_PUBLIC_WHATSAPP_NUMBER). Please use the Consultation Form button to send your brief directly."}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
