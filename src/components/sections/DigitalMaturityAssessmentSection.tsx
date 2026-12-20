"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Download,
  Info,
  RotateCcw,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { ASSESSMENT_QUESTIONS, evaluateMaturity } from "@/data/assessment";
import { Reveal } from "@/components/ui/Reveal";

export function DigitalMaturityAssessmentSection() {
  const { locale, t, navigateToContactWithPrefill } = useApp();
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showResults, setShowResults] = useState(false);
  const [exportingPdf, setExportingPdf] = useState(false);

  const currentQuestion = ASSESSMENT_QUESTIONS[stepIndex];
  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === ASSESSMENT_QUESTIONS.length;

  const result = useMemo(() => evaluateMaturity(answers), [answers]);

  const handleSelectOption = (questionId: string, score: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: score }));
  };

  const handleReset = () => {
    setAnswers({});
    setStepIndex(0);
    setShowResults(false);
  };

  const handleExportPdf = async () => {
    setExportingPdf(true);
    try {
      const { jsPDF } = await import("jspdf");
      const doc = new jsPDF({ unit: "pt", format: "a4" });
      const margin = 48;
      const pageWidth = doc.internal.pageSize.getWidth();
      const maxTextWidth = pageWidth - margin * 2;
      let y = 56;

      // Dark Header Band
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
          ? "Ringkasan Asesmen Kematangan Digital (Indikatif) — vinslab.my.id"
          : "Digital Maturity Assessment Summary (Indicative) — vinslab.my.id",
        margin,
        78
      );
      doc.text(new Date().toLocaleDateString(locale === "id" ? "id-ID" : "en-US"), pageWidth - margin, 78, {
        align: "right",
      });

      y = 140;

      // Score & Stage
      doc.setTextColor(16, 18, 22);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(28);
      doc.text(`${result.percent}%`, margin, y);

      doc.setFontSize(13);
      doc.text(t(result.band.stageLabel), margin + 78, y - 10);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.setTextColor(82, 96, 109);
      doc.text(
        `${locale === "id" ? "Skor Total" : "Total Score"}: ${result.totalScore} / ${result.maxScore}`,
        margin + 78,
        y + 6
      );

      y += 32;
      doc.setTextColor(16, 18, 22);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(12);
      const headlineLines = doc.splitTextToSize(t(result.band.headline), maxTextWidth);
      doc.text(headlineLines, margin, y);
      y += headlineLines.length * 16 + 8;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.setTextColor(42, 49, 58);
      const expLines = doc.splitTextToSize(t(result.band.explanation), maxTextWidth);
      doc.text(expLines, margin, y);
      y += expLines.length * 14 + 20;

      // Dimension Breakdown
      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.setTextColor(16, 18, 22);
      doc.text(
        locale === "id" ? "RINGKASAN PER DIMENSI" : "DIMENSION BREAKDOWN",
        margin,
        y
      );
      y += 16;

      for (const dim of result.dimensionScores) {
        doc.setFont("helvetica", "normal");
        doc.setFontSize(9.5);
        doc.setTextColor(42, 49, 58);
        doc.text(`${t(dim.label)}`, margin, y);
        doc.text(`${dim.score}/${dim.maxScore} (${dim.percent}%)`, pageWidth - margin, y, {
          align: "right",
        });
        y += 6;
        doc.setFillColor(230, 232, 224);
        doc.rect(margin, y, maxTextWidth, 6, "F");
        doc.setFillColor(16, 18, 22);
        doc.rect(margin, y, (maxTextWidth * dim.percent) / 100, 6, "F");
        y += 18;
      }

      y += 10;
      // Recommendations
      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.setTextColor(16, 18, 22);
      doc.text(
        locale === "id" ? "REKOMENDASI PENINGKATAN" : "IMPROVEMENT RECOMMENDATIONS",
        margin,
        y
      );
      y += 16;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.5);
      doc.setTextColor(42, 49, 58);
      for (const rec of result.band.recommendations) {
        const lines = doc.splitTextToSize(`• ${t(rec)}`, maxTextWidth);
        doc.text(lines, margin, y);
        y += lines.length * 13 + 6;
      }

      y += 10;
      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.setTextColor(16, 18, 22);
      doc.text(locale === "id" ? "LANGKAH SELANJUTNYA" : "SUGGESTED NEXT STEPS", margin, y);
      y += 16;
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.5);
      doc.setTextColor(42, 49, 58);
      for (const step of result.band.nextSteps) {
        const lines = doc.splitTextToSize(`- ${t(step)}`, maxTextWidth);
        doc.text(lines, margin, y);
        y += lines.length * 13 + 6;
      }

      // Disclaimer Footer
      doc.setDrawColor(200, 204, 208);
      doc.line(margin, 760, pageWidth - margin, 760);
      doc.setFontSize(8.5);
      doc.setTextColor(100, 112, 124);
      const disclaimer =
        locale === "id"
          ? "Catatan Transparansi: Skor ini merupakan hasil asesmen mandiri yang bersifat indikatif untuk membantu diskusi awal transformasi digital, bukan merupakan sertifikasi atau audit kepatuhan resmi."
          : "Transparency Notice: This score is an indicative self-assessment intended to guide initial digital transformation discussions and does not constitute an official audited certification.";
      doc.text(doc.splitTextToSize(disclaimer, maxTextWidth), margin, 776);

      doc.save("vinlabs-digital-maturity-summary.pdf");
    } finally {
      setExportingPdf(false);
    }
  };

  const handleSendAssessmentToContact = () => {
    const dimSummary = result.dimensionScores
      .map((d) => `- ${t(d.label)}: ${d.score}/${d.maxScore} (${d.percent}%)`)
      .join("\n");

    const description =
      locale === "id"
        ? `[Hasil Asesmen Kematangan Digital Indikatif — vinslab.my.id]\nSkor Indikatif: ${result.percent}% (${t(result.band.stageLabel)})\n\nRincian Dimensi:\n${dimSummary}`
        : `[Indicative Digital Maturity Assessment — vinslab.my.id]\nIndicative Score: ${result.percent}% (${t(result.band.stageLabel)})\n\nDimension Breakdown:\n${dimSummary}`;

    navigateToContactWithPrefill({
      source: "maturity-assessment",
      category: "IT Consulting & Digital Transformation",
      description,
    });
  };

  return (
    <section
      id="assessment"
      className="relative border-b border-border-subtle bg-tech-grid py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="grid grid-cols-1 gap-8 pb-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-fg-muted">
              {locale === "id"
                ? "09 // DIGITAL MATURITY ASSESSMENT"
                : "09 // DIGITAL MATURITY ASSESSMENT"}
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-semibold leading-[1.08] text-fg-primary sm:text-5xl">
              {locale === "id"
                ? "Ukur kesiapan digital organisasi Anda secara terstruktur."
                : "Benchmark your organization’s digital readiness across six engineering dimensions."}
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="flex items-start gap-3 border border-border-subtle bg-bg-primary/90 p-4 text-xs leading-relaxed text-fg-muted">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <span>
                {locale === "id"
                  ? "Transparansi: Penilaian ini adalah asesmen mandiri yang bersifat indikatif untuk membantu memetakan prioritas teknologi Anda, bukan audit atau sertifikasi resmi."
                  : "Transparency: This tool generates an indicative self-assessment to help frame technology priorities; it is not an audited certification."}
              </span>
            </div>
          </Reveal>
        </div>

        {/* Assessment Workspace */}
        <div className="border border-border-subtle bg-bg-primary/95">
          {!showResults ? (
            <div className="p-6 sm:p-10">
              {/* Dimension Stepper Bar */}
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-6">
                <div className="flex flex-wrap gap-2">
                  {ASSESSMENT_QUESTIONS.map((q, idx) => {
                    const isAnswered = answers[q.id] !== undefined;
                    const isCurrent = idx === stepIndex;
                    return (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => setStepIndex(idx)}
                        className={`border px-3 py-1.5 font-mono text-xs transition-colors ${
                          isCurrent
                            ? "badge-lime border-[#D7FF64] font-semibold"
                            : isAnswered
                            ? "border-[#D7FF64]/50 bg-bg-surface text-fg-primary"
                            : "border-border-subtle bg-bg-primary text-fg-muted hover:border-border-strong"
                        }`}
                      >
                        0{idx + 1}
                      </button>
                    );
                  })}
                </div>
                <span className="font-mono text-xs text-fg-muted">
                  {answeredCount} / {ASSESSMENT_QUESTIONS.length}{" "}
                  {locale === "id" ? "DIMENSI DIJAWAB" : "DIMENSIONS COMPLETED"}
                </span>
              </div>

              {/* Active Question */}
              <div className="max-w-4xl">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                  0{stepIndex + 1} {"//"} {t(currentQuestion.dimensionLabel)}
                </p>
                <h3 className="font-editorial mt-3 text-2xl font-semibold leading-snug text-fg-primary sm:text-3xl">
                  {t(currentQuestion.question)}
                </h3>

                <div className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-2">
                  {currentQuestion.options.map((opt) => {
                    const selected = answers[currentQuestion.id] === opt.score;
                    return (
                      <button
                        key={opt.score}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => handleSelectOption(currentQuestion.id, opt.score)}
                        className={`flex flex-col justify-between border p-5 text-left transition-all ${
                          selected
                            ? "border-[#D7FF64] bg-bg-surface"
                            : "border-border-subtle bg-bg-primary hover:border-border-strong hover:bg-bg-surface/40"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <span className="font-editorial text-base font-semibold text-fg-primary">
                            {t(opt.label)}
                          </span>
                          <span
                            className={`font-mono text-xs ${
                              selected ? "text-accent" : "text-fg-muted"
                            }`}
                          >
                            L{opt.score}
                          </span>
                        </div>
                        <p className="mt-2.5 text-xs leading-relaxed text-fg-muted">
                          {t(opt.detail)}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Navigation Footer */}
              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-6">
                <button
                  type="button"
                  onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
                  disabled={stepIndex === 0}
                  className="inline-flex items-center gap-2 border border-border-subtle px-4 py-2.5 text-sm text-fg-secondary transition-colors hover:border-border-strong hover:text-fg-primary disabled:opacity-40"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>{locale === "id" ? "Sebelumnya" : "Previous"}</span>
                </button>

                <div className="flex items-center gap-3">
                  {stepIndex < ASSESSMENT_QUESTIONS.length - 1 ? (
                    <button
                      type="button"
                      onClick={() =>
                        setStepIndex((i) => Math.min(ASSESSMENT_QUESTIONS.length - 1, i + 1))
                      }
                      disabled={answers[currentQuestion.id] === undefined}
                      className="badge-lime inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold transition-opacity hover:opacity-90 disabled:opacity-40"
                    >
                      <span>{locale === "id" ? "Dimensi Berikutnya" : "Next Dimension"}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowResults(true)}
                      disabled={!allAnswered}
                      className="badge-lime inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold transition-opacity hover:opacity-90 disabled:opacity-40"
                    >
                      <span>
                        {locale === "id" ? "Lihat Hasil Asesmen" : "Generate Assessment Result"}
                      </span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ) : (
            /* Results View */
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Score & Dimension Breakdown */}
              <div className="border-b border-border-subtle bg-bg-surface/45 p-6 sm:p-10 lg:col-span-5 lg:border-r lg:border-b-0">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                  {locale === "id" ? "SKOR INDIKATIF" : "INDICATIVE MATURITY SCORE"}
                </span>

                <div className="mt-5 flex items-baseline gap-4">
                  <span className="font-editorial text-6xl font-bold text-fg-primary sm:text-7xl">
                    {result.percent}%
                  </span>
                  <span className="font-mono text-xs text-fg-muted">
                    ({result.totalScore} / {result.maxScore} PTS)
                  </span>
                </div>

                <div className="mt-3 inline-block border border-[#D7FF64]/50 bg-bg-primary px-3 py-1 font-mono text-xs text-fg-primary">
                  {t(result.band.stageLabel)}
                </div>

                {/* Dimension Bars */}
                <div className="mt-8 space-y-4">
                  {result.dimensionScores.map((dim) => (
                    <div key={dim.dimensionId}>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-fg-secondary">{t(dim.label)}</span>
                        <span className="font-mono text-fg-muted">
                          {dim.score}/{dim.maxScore}
                        </span>
                      </div>
                      <div className="mt-1.5 h-2 w-full bg-bg-primary">
                        <div
                          className="h-full bg-[#D7FF64] transition-all duration-500"
                          style={{ width: `${dim.percent}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-8 inline-flex items-center gap-2 font-mono text-xs text-fg-muted transition-colors hover:text-fg-primary"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>{locale === "id" ? "Ulangi Asesmen" : "Retake Assessment"}</span>
                </button>
              </div>

              {/* Right Interpretation, Recommendations & PDF Export */}
              <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7">
                <div>
                  <h3 className="font-editorial text-2xl font-semibold leading-snug text-fg-primary sm:text-3xl">
                    {t(result.band.headline)}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-fg-secondary sm:text-base">
                    {t(result.band.explanation)}
                  </p>

                  <div className="mt-8">
                    <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
                      {locale === "id" ? "Rekomendasi Peningkatan" : "Improvement Recommendations"}
                    </h4>
                    <ul className="mt-3.5 space-y-3">
                      {result.band.recommendations.map((rec, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-fg-secondary">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#D7FF64]" />
                          <span>{t(rec)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
                      {locale === "id" ? "Langkah Selanjutnya yang Disarankan" : "Suggested Next Steps"}
                    </h4>
                    <ul className="mt-3 space-y-2 text-sm text-fg-secondary">
                      {result.band.nextSteps.map((step, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="font-mono text-xs text-fg-muted">0{idx + 1}.</span>
                          <span>{t(step)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <p className="mt-6 border border-border-subtle bg-bg-surface/40 p-3.5 text-xs leading-relaxed text-fg-muted">
                    {locale === "id"
                      ? "Penafian: Hasil ini bersifat indikatif berdasarkan jawaban mandiri Anda dan bukan merupakan sertifikasi audit formal."
                      : "Disclaimer: These results represent an indicative self-assessment based on your inputs and are not an audited certification."}
                  </p>
                </div>

                <div className="mt-8 flex flex-col gap-3 border-t border-border-subtle pt-6 sm:flex-row">
                  <button
                    type="button"
                    onClick={handleExportPdf}
                    disabled={exportingPdf}
                    className="inline-flex items-center justify-center gap-2 border border-border-strong bg-bg-surface px-5 py-3.5 text-sm font-semibold text-fg-primary transition-colors hover:border-[#D7FF64] disabled:opacity-50"
                  >
                    <Download className="h-4 w-4" />
                    <span>
                      {exportingPdf
                        ? locale === "id"
                          ? "Menyiapkan PDF..."
                          : "Generating PDF..."
                        : locale === "id"
                        ? "Unduh Ringkasan PDF"
                        : "Download Summary PDF"}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={handleSendAssessmentToContact}
                    className="badge-lime inline-flex flex-1 items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold transition-opacity hover:opacity-90"
                  >
                    <span>
                      {locale === "id"
                        ? "Diskusikan Hasil dengan Vinlabs"
                        : "Review Results with Vinlabs"}
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
