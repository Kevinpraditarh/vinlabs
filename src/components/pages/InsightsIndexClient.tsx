"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, BookOpen, Clock } from "lucide-react";
import { useApp } from "@/context/AppContext";
import type { PublicInsightItem } from "@/lib/cms";

export function InsightsIndexClient({ articles = [] }: { articles?: PublicInsightItem[] }) {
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
            BEHIND THE BUILD // ENGINEERING JOURNAL
          </p>
          <h1 className="font-editorial mt-3 text-4xl font-semibold leading-[1.06] text-fg-primary sm:text-6xl">
            {locale === "id" ? "Jurnal Rekayasa Vinlabs" : "Vinlabs Engineering Journal"}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed text-fg-secondary">
            {locale === "id"
              ? "Catatan teknis mendalam mengenai keputusan arsitektur, ketangguhan integrasi, performa web, keamanan aplikasi, serta adopsi AI yang terukur."
              : "In-depth technical essays examining architecture trade-offs, resilient integrations, web performance, security hardening, and pragmatic AI adoption."}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {articles.map((article) => (
            <article
              key={article.slug}
              className="flex flex-col justify-between border border-border-subtle bg-bg-primary p-7 transition-colors hover:border-border-strong"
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
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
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

                <h2 className="font-editorial mt-4 text-2xl font-semibold leading-snug text-fg-primary">
                  <Link href={`/insights/${article.slug}`} className="hover:text-accent">
                    {t(article.title)}
                  </Link>
                </h2>

                <p className="mt-4 text-sm leading-relaxed text-fg-muted">
                  {t(article.subtitle)}
                </p>
              </div>

              <div className="mt-8 border-t border-border-subtle pt-5">
                <Link
                  href={`/insights/${article.slug}`}
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-fg-primary hover:text-accent"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>{locale === "id" ? "Baca Selengkapnya" : "Read Full Essay"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
