"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Clock } from "lucide-react";
import { useApp } from "@/context/AppContext";
import type { PublicInsightItem } from "@/lib/cms";

export function InsightDetailClient({ article }: { article: PublicInsightItem }) {
  const { locale, t } = useApp();
  const bodyHtml =
    locale === "en" && article.contentEnHtml ? article.contentEnHtml : article.contentHtml;

  return (
    <article className="min-h-screen bg-bg-primary pt-32 pb-24">
      <div className="mx-auto max-w-[920px] px-5 sm:px-8 lg:px-10">
        <Link
          href="/insights"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-fg-muted transition-colors hover:text-fg-primary"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{locale === "id" ? "Kembali ke Jurnal Rekayasa" : "Back to Engineering Journal"}</span>
        </Link>

        <header className="mt-8 border-b border-border-subtle pb-10">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-fg-muted">
            <span className="text-accent">{article.code}</span>
            <span>{"//"}</span>
            <span>{t(article.category)}</span>
            <span>{"//"}</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" />
              <span>
                {article.readingTimeMinutes}{" "}
                {locale === "id" ? "menit baca" : "min read"}
              </span>
            </span>
          </div>

          <h1 className="font-editorial mt-4 text-3xl font-semibold leading-[1.1] text-fg-primary sm:text-5xl">
            {t(article.title)}
          </h1>

          <p className="mt-5 text-base leading-relaxed text-fg-secondary sm:text-lg">
            {t(article.subtitle)}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-fg-muted">
            <span>{article.authorName}</span>
            <div className="flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <span key={tag} className="border border-border-subtle px-2 py-0.5">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </header>

        {article.coverImageUrl && (
          <div className="mt-8 overflow-hidden border border-border-subtle bg-bg-surface/40">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={article.coverImageUrl}
              alt={t(article.title)}
              className="max-h-[420px] w-full object-cover"
            />
          </div>
        )}

        {/* Sanitized Rich-Text Article Body */}
        <div
          className="mt-12 space-y-5 text-base leading-[1.8] text-fg-secondary [&_blockquote]:my-6 [&_blockquote]:border-l-2 [&_blockquote]:border-[#D7FF64] [&_blockquote]:bg-bg-surface/50 [&_blockquote]:p-6 [&_blockquote]:text-fg-primary [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:font-editorial [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-fg-primary [&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:font-semibold [&_h3]:text-fg-primary [&_ul]:list-disc [&_ul]:pl-6"
          dangerouslySetInnerHTML={{ __html: bodyHtml }}
        />

        {article.keyTakeaways.length > 0 && (
          <section className="mt-14 border border-border-subtle bg-bg-surface/40 p-7 sm:p-9">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              {locale === "id" ? "RINGKASAN UTAMA" : "KEY ENGINEERING TAKEAWAYS"}
            </h2>
            <ul className="mt-5 space-y-3">
              {article.keyTakeaways.map((takeaway, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-fg-primary sm:text-base">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>{t(takeaway)}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-border-subtle pt-10 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-editorial text-2xl font-semibold text-fg-primary">
              {locale === "id"
                ? "Ingin menerapkan arsitektur ini di organisasi Anda?"
                : "Want to apply these engineering patterns to your systems?"}
            </h2>
            <p className="mt-1 text-sm text-fg-muted">
              {locale === "id"
                ? "Terhubung dengan tim rekayasa Vinlabs Teknologi Indonesia."
                : "Connect with the Vinlabs Teknologi Indonesia engineering team."}
            </p>
          </div>
          <Link
            href="/#contact"
            className="badge-lime inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold"
          >
            <span>{locale === "id" ? "Mulai Diskusi" : "Start a Conversation"}</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
