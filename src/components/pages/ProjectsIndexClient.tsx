"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, ExternalLink, FileCode2, Lock } from "lucide-react";
import { useApp } from "@/context/AppContext";
import type { PublicProjectItem } from "@/lib/cms";
import { PROJECT_LINKS_BY_SLUG } from "@/lib/project-links";

export function ProjectsIndexClient({ projects = [] }: { projects?: PublicProjectItem[] }) {
  const { locale, t } = useApp();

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

        <div className="mt-8 border-b border-border-subtle pb-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            {locale === "id" ? "ARSIP STUDI KASUS & ARSITEKTUR" : "CASE STUDY & ARCHITECTURE ARCHIVE"}
          </p>
          <h1 className="font-editorial mt-3 text-4xl font-semibold leading-[1.06] text-fg-primary sm:text-6xl">
            {locale === "id" ? "Studi Kasus & Proyek Pilihan" : "Selected Work & Case Studies"}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-fg-secondary">
            {locale === "id"
              ? "Eksplorasi studi kasus dan sistem produksi yang dibangun Vinslab untuk membantu organisasi mempercepat operasional, integrasi, dan layanan digital."
              : "Explore production case studies and software architectures engineered by Vinslab across healthcare, enterprise operations, and digital platforms."}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {projects.map((study) => (
            <article
              key={study.slug}
              className="flex flex-col justify-between border border-border-subtle bg-bg-primary p-7 transition-colors hover:border-border-strong"
            >
              <div>
                {study.thumbnailUrl && (
                  <Link
                    href={`/projects/${study.slug}`}
                    className="mb-5 block aspect-video overflow-hidden border border-border-subtle bg-bg-surface/40"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={study.thumbnailUrl}
                      alt={t(study.title)}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </Link>
                )}
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="text-accent">{study.code}</span>
                  {study.isSampleTemplate && (
                    <span className="border border-[#D7FF64]/50 px-2 py-0.5 text-[0.62rem] uppercase text-fg-primary">
                      {locale === "id" ? "SAMPEL TEMPLATE" : "SAMPLE TEMPLATE"}
                    </span>
                  )}
                </div>
                <p className="mt-4 font-mono text-[0.7rem] text-fg-muted">
                  {t(study.industry)}
                </p>
                <h2 className="font-editorial mt-2 text-2xl font-semibold leading-snug text-fg-primary">
                  <Link href={`/projects/${study.slug}`} className="hover:text-accent">
                    {t(study.title)}
                  </Link>
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-fg-secondary">
                  {t(study.overview)}
                </p>

                <div className="mt-6 flex flex-wrap gap-1.5">
                  {study.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-border-subtle bg-bg-surface/40 px-2 py-0.5 font-mono text-[0.66rem] text-fg-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 border-t border-border-subtle pt-5">
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  {PROJECT_LINKS_BY_SLUG[study.slug]?.links.map((ext) => (
                    <a
                      key={ext.href}
                      href={ext.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-border-strong bg-bg-surface/50 px-2.5 py-1 font-mono text-[0.66rem] text-fg-primary hover:border-[#D7FF64] hover:text-accent"
                    >
                      <span>{ext.label}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ))}
                  {PROJECT_LINKS_BY_SLUG[study.slug]?.isPrivateOnly && (
                    <span className="inline-flex items-center gap-1.5 font-mono text-[0.66rem] text-fg-muted">
                      <Lock className="h-3.5 w-3.5" />
                      <span>{locale === "id" ? "Jaringan Privat" : "Private Network"}</span>
                    </span>
                  )}
                  {!PROJECT_LINKS_BY_SLUG[study.slug] && (
                    <span className="inline-flex items-center gap-2 font-mono text-[0.66rem] text-fg-muted">
                      <FileCode2 className="h-3.5 w-3.5" />
                      <span>{t(study.engagementType)}</span>
                    </span>
                  )}
                </div>
                <Link
                  href={`/projects/${study.slug}`}
                  className="badge-lime inline-flex w-full items-center justify-center gap-2 px-4 py-3 text-xs font-semibold uppercase tracking-wider"
                >
                  <span>{locale === "id" ? "Buka Studi Kasus" : "Open Case Study"}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
