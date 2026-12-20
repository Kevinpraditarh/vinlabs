"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, FileCode2, Lock } from "lucide-react";
import { useApp } from "@/context/AppContext";
import type { PublicProjectItem } from "@/lib/cms";
import { PROJECT_LINKS_BY_SLUG } from "@/lib/project-links";
import { Reveal } from "@/components/ui/Reveal";

function CaseStudyDiagram({ accent }: { accent: "grid" | "nodes" | "layers" }) {
  if (accent === "nodes") {
    return (
      <svg viewBox="0 0 360 180" className="h-full w-full" aria-hidden="true">
        <line x1="64" y1="90" x2="180" y2="52" stroke="currentColor" strokeOpacity="0.3" />
        <line x1="64" y1="90" x2="180" y2="128" stroke="currentColor" strokeOpacity="0.3" />
        <line x1="180" y1="52" x2="296" y2="90" stroke="#D7FF64" strokeOpacity="0.7" />
        <line x1="180" y1="128" x2="296" y2="90" stroke="currentColor" strokeOpacity="0.3" />
        <line x1="180" y1="52" x2="180" y2="128" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="3 4" />
        <circle cx="64" cy="90" r="16" fill="var(--bg-primary)" stroke="currentColor" strokeOpacity="0.55" />
        <circle cx="180" cy="52" r="18" fill="var(--bg-primary)" stroke="#D7FF64" strokeWidth="1.5" />
        <circle cx="180" cy="128" r="16" fill="var(--bg-primary)" stroke="currentColor" strokeOpacity="0.55" />
        <circle cx="296" cy="90" r="20" fill="var(--bg-primary)" stroke="#D7FF64" strokeWidth="1.5" />
        <circle cx="296" cy="90" r="5" fill="#D7FF64" />
      </svg>
    );
  }
  if (accent === "layers") {
    return (
      <svg viewBox="0 0 360 180" className="h-full w-full" aria-hidden="true">
        <polygon points="180,22 302,62 180,102 58,62" fill="none" stroke="#D7FF64" strokeWidth="1.5" />
        <polygon points="180,54 302,94 180,134 58,94" fill="none" stroke="currentColor" strokeOpacity="0.45" />
        <polygon points="180,86 302,126 180,166 58,126" fill="none" stroke="currentColor" strokeOpacity="0.25" />
        <circle cx="180" cy="62" r="4" fill="#D7FF64" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 360 180" className="h-full w-full" aria-hidden="true">
      <rect x="36" y="24" width="288" height="132" fill="none" stroke="currentColor" strokeOpacity="0.35" />
      <line x1="36" y1="54" x2="324" y2="54" stroke="currentColor" strokeOpacity="0.25" />
      <rect x="52" y="70" width="112" height="70" fill="none" stroke="currentColor" strokeOpacity="0.35" />
      <rect x="178" y="70" width="130" height="32" fill="none" stroke="#D7FF64" strokeWidth="1.5" />
      <rect x="178" y="110" width="60" height="30" fill="none" stroke="currentColor" strokeOpacity="0.35" />
      <rect x="248" y="110" width="60" height="30" fill="none" stroke="currentColor" strokeOpacity="0.35" />
    </svg>
  );
}

export function SelectedWorkSection({ projects = [] }: { projects?: PublicProjectItem[] }) {
  const { locale, t } = useApp();
  const featuredProjects = projects.slice(0, 3);

  return (
    <section id="projects" className="relative border-b border-border-subtle py-24 sm:py-32">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="grid grid-cols-1 gap-8 pb-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-fg-muted">
              {locale === "id"
                ? "06 // STUDI KASUS & ARSITEKTUR REFERENSI"
                : "06 // SELECTED WORK & CASE STUDIES"}
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-semibold leading-[1.08] text-fg-primary sm:text-5xl">
              {locale === "id"
                ? "Bagaimana kami memecah kompleksitas menjadi sistem produksi."
                : "How we architect complex business requirements into dependable software."}
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5 lg:flex lg:flex-col lg:items-end">
            <p className="text-sm leading-relaxed text-fg-muted lg:text-right">
              {locale === "id"
                ? "Kumpulan proyek nyata yang telah dirancang dan dibangun untuk berbagai sektor—mulai dari layanan kesehatan, enterprise ERP, agribisnis, hingga pendidikan."
                : "Real-world engineering engagements delivered across healthcare, enterprise ERP, agribusiness, and digital education."}
            </p>
            <Link
              href="/projects"
              className="mt-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-fg-primary underline decoration-[#D7FF64] underline-offset-4 hover:opacity-80"
            >
              <span>{locale === "id" ? "Lihat Semua Studi Kasus" : "View All Case Studies"}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>
        </div>

        {/* Asymmetric Editorial Case Study Stack (Top 3 Featured on Homepage) */}
        <div className="space-y-6">
          {featuredProjects.map((study, idx) => (
            <Reveal
              key={study.slug}
              delay={idx * 0.06}
              className="group border border-border-subtle bg-bg-primary transition-colors hover:border-border-strong"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Visual Architecture Preview */}
                <div className="flex flex-col justify-between border-b border-border-subtle bg-bg-surface/40 p-6 lg:col-span-4 lg:border-r lg:border-b-0">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="text-accent">{study.code}</span>
                    {study.isSampleTemplate && (
                      <span className="border border-[#D7FF64]/50 bg-bg-primary px-2 py-0.5 text-[0.62rem] uppercase tracking-wider text-fg-primary">
                        {locale === "id" ? "SAMPEL TEMPLATE" : "SAMPLE TEMPLATE"}
                      </span>
                    )}
                  </div>
                  <div className="my-6 h-40 overflow-hidden border border-border-subtle bg-bg-primary/60 text-fg-primary">
                    {study.thumbnailUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={study.thumbnailUrl}
                        alt={t(study.title)}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <CaseStudyDiagram accent={study.visualAccent} />
                    )}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {study.techStack.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="border border-border-subtle bg-bg-primary/80 px-2 py-0.5 font-mono text-[0.66rem] text-fg-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Editorial Details */}
                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-8">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-fg-muted">
                      <span>{t(study.industry)}</span>
                      <span>•</span>
                      <span>{t(study.engagementType)}</span>
                    </div>

                    <h3 className="font-editorial mt-3 text-2xl font-semibold leading-snug text-fg-primary sm:text-3xl">
                      <Link
                        href={`/projects/${study.slug}`}
                        className="transition-colors hover:text-accent"
                      >
                        {t(study.title)}
                      </Link>
                    </h3>

                    <p className="mt-4 text-sm leading-relaxed text-fg-secondary sm:text-base">
                      {t(study.overview)}
                    </p>

                    <div className="mt-6 grid grid-cols-1 gap-4 border-t border-border-subtle pt-5 sm:grid-cols-2">
                      <div>
                        <span className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-fg-muted">
                          {locale === "id" ? "Tantangan" : "Challenge"}
                        </span>
                        <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-fg-muted sm:text-sm">
                          {t(study.challenge)}
                        </p>
                      </div>
                      <div>
                        <span className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-fg-muted">
                          {locale === "id" ? "Pendekatan Solusi" : "Solution Approach"}
                        </span>
                        <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-fg-muted sm:text-sm">
                          {t(study.solutionApproach)}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-5">
                    <div className="flex flex-wrap items-center gap-2">
                      {PROJECT_LINKS_BY_SLUG[study.slug]?.links.map((ext) => (
                        <a
                          key={ext.href}
                          href={ext.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 border border-border-strong bg-bg-primary px-3 py-1.5 font-mono text-[0.68rem] font-medium text-fg-primary transition-colors hover:border-[#D7FF64] hover:text-accent"
                        >
                          <span>{ext.label}</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      ))}
                      {PROJECT_LINKS_BY_SLUG[study.slug]?.isPrivateOnly && (
                        <span className="inline-flex items-center gap-1.5 font-mono text-[0.68rem] text-fg-muted">
                          <Lock className="h-3.5 w-3.5" />
                          <span>
                            {locale === "id" ? "Sistem Jaringan Privat" : "Private Network System"}
                          </span>
                        </span>
                      )}
                      {!PROJECT_LINKS_BY_SLUG[study.slug] && (
                        <span className="inline-flex items-center gap-2 font-mono text-[0.68rem] text-fg-muted">
                          <FileCode2 className="h-3.5 w-3.5" />
                          <span>
                            {locale === "id"
                              ? "Studi kasus arsitektur & implementasi"
                              : "Architecture & implementation case study"}
                          </span>
                        </span>
                      )}
                    </div>
                    <Link
                      href={`/projects/${study.slug}`}
                      className="inline-flex items-center gap-2 border border-border-strong bg-bg-surface/60 px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-fg-primary transition-colors hover:border-[#D7FF64] hover:bg-bg-surface"
                    >
                      <span>{locale === "id" ? "Baca Studi Kasus Lengkap" : "Read Full Case Study"}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {projects.length > 3 && (
          <div className="mt-10 flex justify-center">
            <Link
              href="/projects"
              className="badge-lime inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-semibold transition-opacity hover:opacity-90"
            >
              <span>
                {locale === "id"
                  ? `Lihat Semua ${projects.length} Studi Kasus`
                  : `Explore All ${projects.length} Case Studies`}
              </span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
