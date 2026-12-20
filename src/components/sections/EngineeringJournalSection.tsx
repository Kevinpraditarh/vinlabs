"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Clock } from "lucide-react";
import { useApp } from "@/context/AppContext";
import type { PublicInsightItem } from "@/lib/cms";
import { Reveal } from "@/components/ui/Reveal";

export function EngineeringJournalSection({ articles = [] }: { articles?: PublicInsightItem[] }) {
  const { locale, t } = useApp();

  return (
    <section
      id="insights"
      className="relative border-b border-border-subtle bg-bg-surface/25 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="grid grid-cols-1 gap-8 pb-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-fg-muted">
              {locale === "id"
                ? "07 // BEHIND THE BUILD — JURNAL REKAYASA"
                : "07 // BEHIND THE BUILD — ENGINEERING JOURNAL"}
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-semibold leading-[1.08] text-fg-primary sm:text-5xl">
              {locale === "id"
                ? "Keputusan arsitektur, pelajaran teknis, dan cara kami membangun perangkat lunak."
                : "Architecture decisions, engineering trade-offs, and how we build resilient software."}
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5 lg:flex lg:flex-col lg:items-end">
            <p className="text-sm leading-relaxed text-fg-muted lg:text-right">
              {locale === "id"
                ? "Catatan rekayasa langsung dari praktik pengembangan kami—membahas integrasi enterprise, keamanan, performa web, hingga adopsi AI yang pragmatis."
                : "Technical essays from our engineering practice covering enterprise integration, security hardening, web performance, and pragmatic AI adoption."}
            </p>
            <Link
              href="/insights"
              className="mt-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-fg-primary underline decoration-[#D7FF64] underline-offset-4 hover:opacity-80"
            >
              <span>{locale === "id" ? "Buka Arsip Jurnal" : "Browse Engineering Journal"}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </Reveal>
        </div>

        {/* 3-Column Editorial Journal Cards */}
        <div className="grid grid-cols-1 gap-px border border-border-subtle bg-border-subtle lg:grid-cols-3">
          {articles.map((article, idx) => (
            <Reveal
              key={article.slug}
              delay={idx * 0.06}
              className="group flex flex-col justify-between bg-bg-primary p-7 transition-colors hover:bg-bg-surface/65 sm:p-8"
            >
              <div>
                {article.coverImageUrl && (
                  <Link
                    href={`/insights/${article.slug}`}
                    className="mb-5 block aspect-video overflow-hidden border border-border-subtle bg-bg-surface/40"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={article.coverImageUrl}
                      alt={t(article.title)}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>
                )}
                <div className="flex items-center justify-between font-mono text-xs text-fg-muted">
                  <span className="text-accent">{article.code}</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    <span>
                      {article.readingTimeMinutes} {locale === "id" ? "mnt" : "min"}
                    </span>
                  </span>
                </div>

                <div className="mt-4 inline-block border border-border-subtle px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-wider text-fg-secondary">
                  {t(article.category)}
                </div>

                <h3 className="font-editorial mt-5 text-xl font-semibold leading-snug text-fg-primary sm:text-2xl">
                  <Link
                    href={`/insights/${article.slug}`}
                    className="transition-colors hover:text-accent"
                  >
                    {t(article.title)}
                  </Link>
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-fg-muted">
                  {t(article.subtitle)}
                </p>
              </div>

              <div className="mt-8 border-t border-border-subtle pt-5">
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {article.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[0.65rem] text-fg-muted"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/insights/${article.slug}`}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-fg-primary transition-colors group-hover:text-accent"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>{locale === "id" ? "Baca Catatan Teknis" : "Read Technical Essay"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
