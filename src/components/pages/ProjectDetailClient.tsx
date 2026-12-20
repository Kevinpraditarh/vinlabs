"use client";

import React from "react";
import Link from "next/link";
import { AlertCircle, ArrowLeft, ArrowUpRight, CheckCircle2, ExternalLink, Layers, Lock } from "lucide-react";
import { useApp } from "@/context/AppContext";
import type { PublicProjectItem } from "@/lib/cms";
import { PROJECT_LINKS_BY_SLUG } from "@/lib/project-links";

export function ProjectDetailClient({ study }: { study: PublicProjectItem }) {
  const { locale, t, navigateToContactWithPrefill } = useApp();

  return (
    <article className="min-h-screen bg-bg-primary pt-32 pb-24">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-10">
        {/* Back Link */}
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-fg-muted transition-colors hover:text-fg-primary"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{locale === "id" ? "Semua Studi Kasus" : "All Case Studies"}</span>
        </Link>

        {/* Transparent Sample Template Banner */}
        {study.isSampleTemplate && (
          <div className="mt-8 flex items-start gap-3 border border-[#D7FF64]/50 bg-bg-surface/60 p-4 text-xs leading-relaxed text-fg-primary sm:text-sm">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
            <span>
              {locale === "id"
                ? "STUDI KASUS SAMPEL — TEMPLATE DAPAT DIEDIT. Perbarui melalui Vinslab Control Center."
                : "SAMPLE CASE STUDY — EDITABLE TEMPLATE. Manage via Vinslab Control Center."}
            </span>
          </div>
        )}

        {/* Editorial Header */}
        <header className="mt-8 border-b border-border-subtle pb-10">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-fg-muted">
            <span className="text-accent">{study.code}</span>
            <span>{"//"}</span>
            <span>{t(study.industry)}</span>
            <span>{"//"}</span>
            <span>{t(study.engagementType)}</span>
          </div>

          <h1 className="font-editorial mt-4 text-3xl font-semibold leading-[1.08] text-fg-primary sm:text-5xl lg:text-6xl">
            {t(study.title)}
          </h1>

          <p className="mt-6 max-w-3xl text-base leading-relaxed text-fg-secondary sm:text-lg">
            {t(study.overview)}
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {study.techStack.map((tech) => (
              <span
                key={tech}
                className="border border-border-strong bg-bg-surface/50 px-3 py-1 font-mono text-xs text-fg-primary"
              >
                {tech}
              </span>
            ))}
          </div>

          {(PROJECT_LINKS_BY_SLUG[study.slug]?.links.length ||
            PROJECT_LINKS_BY_SLUG[study.slug]?.isPrivateOnly) && (
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {PROJECT_LINKS_BY_SLUG[study.slug]?.links.map((ext) => (
                <a
                  key={ext.href}
                  href={ext.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="badge-lime inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold"
                >
                  <span>{ext.label}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ))}
              {PROJECT_LINKS_BY_SLUG[study.slug]?.isPrivateOnly && (
                <span className="inline-flex items-center gap-2 border border-border-subtle bg-bg-surface/40 px-3.5 py-2 font-mono text-xs text-fg-muted">
                  <Lock className="h-3.5 w-3.5" />
                  <span>
                    {locale === "id"
                      ? "Berjalan di Jaringan Privat / Internal (Screenshot Ditampilkan)"
                      : "Deployed on Private Internal Network (Screenshots Shown)"}
                  </span>
                </span>
              )}
            </div>
          )}
        </header>

        {study.galleryImages && study.galleryImages.length > 1 ? (
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {study.galleryImages.map((imgUrl, idx) => (
              <div
                key={idx}
                className="overflow-hidden border border-border-subtle bg-bg-surface/40"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imgUrl}
                  alt={`${t(study.title)} — Screenshot ${idx + 1}`}
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        ) : study.thumbnailUrl ? (
          <div className="mt-8 overflow-hidden border border-border-subtle bg-bg-surface/40">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={study.thumbnailUrl}
              alt={t(study.title)}
              className="max-h-[460px] w-full object-cover"
            />
          </div>
        ) : null}

        {/* Challenge & Solution Split */}
        <section className="mt-12 grid grid-cols-1 gap-px border border-border-subtle bg-border-subtle md:grid-cols-2">
          <div className="bg-bg-primary p-7 sm:p-9">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
              {"01 //"} {locale === "id" ? "Tantangan Bisnis" : "Business Challenge"}
            </span>
            <p className="mt-4 text-sm leading-relaxed text-fg-secondary sm:text-base">
              {t(study.challenge)}
            </p>
          </div>
          <div className="bg-bg-surface/40 p-7 sm:p-9">
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              {"02 //"} {locale === "id" ? "Pendekatan Solusi" : "Solution Approach"}
            </span>
            <p className="mt-4 text-sm leading-relaxed text-fg-secondary sm:text-base">
              {t(study.solutionApproach)}
            </p>
          </div>
        </section>

        {/* Architecture Highlights */}
        <section className="mt-12 border border-border-subtle bg-bg-surface/30 p-7 sm:p-9">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
            <Layers className="h-4 w-4 text-accent" />
            <span>
              {"03 //"} {locale === "id" ? "Sorotan Arsitektur Teknis" : "Architecture Highlights"}
            </span>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {study.architectureHighlights.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 border border-border-subtle bg-bg-primary p-4 text-sm text-fg-primary"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{t(item)}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Implementation Process */}
        <section className="mt-12">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
            {"04 //"} {locale === "id" ? "Proses Implementasi" : "Implementation Process"}
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-px border border-border-subtle bg-border-subtle md:grid-cols-3">
            {study.implementationProcess.map((stage) => (
              <div key={stage.stage} className="bg-bg-primary p-6 sm:p-7">
                <span className="font-mono text-xs text-accent">STAGE {stage.stage}</span>
                <h3 className="font-editorial mt-3 text-lg font-semibold text-fg-primary">
                  {t(stage.title)}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-fg-muted">
                  {t(stage.detail)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Results / Verified Outcome Structure */}
        <section className="mt-12 border border-border-subtle bg-bg-surface/40 p-7 sm:p-9">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
            {"05 //"}{" "}
            {locale === "id"
              ? "Hasil & Dampak Terukur (Struktur Terverifikasi)"
              : "Results & Measurable Impact (Verification Slot)"}
          </h2>
          <ul className="mt-5 space-y-3">
            {study.expectedOutcomes.map((outcome, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-sm leading-relaxed text-fg-secondary sm:text-base"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#D7FF64]" />
                <span>{t(outcome)}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Conversion Footer */}
        <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-border-subtle pt-10 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-editorial text-2xl font-semibold text-fg-primary">
              {locale === "id"
                ? "Memiliki tantangan arsitektur serupa?"
                : "Facing a similar engineering challenge?"}
            </h2>
            <p className="mt-1 text-sm text-fg-muted">
              {locale === "id"
                ? "Diskusikan kebutuhan sistem Anda secara langsung dengan tim rekayasa Vinslab."
                : "Discuss your requirements directly with Vinslab solution architects."}
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              navigateToContactWithPrefill({
                source: "direct",
                description:
                  locale === "id"
                    ? `Tertarik mendiskusikan pendekatan arsitektur serupa studi kasus: ${study.title.id}.`
                    : `Interested in discussing an architecture similar to: ${study.title.en}.`,
              })
            }
            className="badge-lime inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold"
          >
            <span>{locale === "id" ? "Diskusikan Proyek" : "Start a Project"}</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
