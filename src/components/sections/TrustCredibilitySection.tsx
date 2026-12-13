"use client";

import React from "react";
import { ShieldCheck, FileCheck2 } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { ENGINEERING_COMMITMENTS, VERIFIED_CREDIBILITY_SLOTS } from "@/data/trust";
import type { PublicClientItem, PublicTestimonialItem } from "@/lib/cms";
import { Reveal } from "@/components/ui/Reveal";

export function TrustCredibilitySection({
  testimonials = [],
  clients = [],
}: {
  testimonials?: PublicTestimonialItem[];
  clients?: PublicClientItem[];
}) {
  const { locale, t } = useApp();

  return (
    <section id="trust" className="relative border-b border-border-subtle py-24 sm:py-32">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="grid grid-cols-1 gap-8 pb-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-fg-muted">
              {locale === "id" ? "10 // KREDIBILITAS & STANDAR KEAMANAN" : "10 // TRUST & ENGINEERING ASSURANCE"}
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-semibold leading-[1.08] text-fg-primary sm:text-5xl">
              {locale === "id"
                ? "Kepercayaan dibangun lewat transparansi, keamanan, dan disiplin eksekusi."
                : "Credibility earned through transparency, security discipline, and verifiable engineering."}
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-fg-muted sm:text-base">
              {locale === "id"
                ? "Kami tidak menampilkan logo klien, angka statistik, atau testimoni fiktif. Di bawah ini adalah standar rekayasa kami beserta struktur siap isi untuk kredensial terverifikasi Vinlabs."
                : "We never fabricate client logos, testimonials, or unverified metrics. Below are our active engineering commitments alongside structured slots prepared for company-approved credentials."}
            </p>
          </Reveal>
        </div>

        {/* Authentic Security & Engineering Standards */}
        <div className="grid grid-cols-1 gap-px border border-border-subtle bg-border-subtle md:grid-cols-2 lg:grid-cols-4">
          {ENGINEERING_COMMITMENTS.map((item, idx) => (
            <Reveal
              key={item.code}
              delay={idx * 0.05}
              className="flex flex-col justify-between bg-bg-primary p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-accent">{item.code}</span>
                  <ShieldCheck className="h-4 w-4 text-fg-muted" />
                </div>
                <h3 className="font-editorial mt-5 text-lg font-semibold text-fg-primary">
                  {t(item.title)}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-fg-muted">
                  {t(item.description)}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Published Clients & Testimonials from CMS (when available) */}
        {clients.length > 0 && (
          <Reveal delay={0.08} className="mt-10 border border-border-subtle bg-bg-surface/35 p-6 sm:p-8">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
              {locale === "id" ? "KLIEN & MITRA TERVERIFIKASI" : "VERIFIED CLIENTS & PARTNERS"}
            </p>
            <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {clients.map((client) => (
                <div
                  key={client.id}
                  className="flex h-20 items-center justify-center border border-border-subtle bg-bg-primary px-4 text-center"
                >
                  {client.logoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={client.logoUrl}
                      alt={client.companyName}
                      className="max-h-10 max-w-full object-contain"
                    />
                  ) : (
                    <span className="font-editorial text-sm font-semibold text-fg-primary">
                      {client.companyName}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </Reveal>
        )}

        {testimonials.length > 0 && (
          <Reveal delay={0.1} className="mt-8 grid grid-cols-1 gap-px border border-border-subtle bg-border-subtle md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((item) => (
              <blockquote key={item.id} className="flex flex-col justify-between bg-bg-primary p-7">
                <p className="text-sm leading-relaxed text-fg-secondary">
                  &ldquo;{t(item.quote)}&rdquo;
                </p>
                <footer className="mt-6 border-t border-border-subtle pt-4">
                  <div className="font-editorial text-sm font-semibold text-fg-primary">
                    {item.clientName}
                  </div>
                  <div className="font-mono text-xs text-fg-muted">
                    {item.position} · {item.company}
                  </div>
                </footer>
              </blockquote>
            ))}
          </Reveal>
        )}

        {/* Clean Editable Placeholder Architecture for Verified Credibility Assets */}
        {clients.length === 0 && testimonials.length === 0 && (
        <Reveal delay={0.1} className="mt-10 border border-dashed border-border-strong bg-bg-surface/30 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-4">
            <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.18em] text-fg-secondary">
              <FileCheck2 className="h-4 w-4 text-accent" />
              <span>
                {locale === "id"
                  ? "STRUKTUR SIAP ISI — ASET KREDIBILITAS TERVERIFIKASI"
                  : "VERIFIED CREDIBILITY SLOTS — READY FOR COMPANY-APPROVED ASSETS"}
              </span>
            </div>
            <span className="font-mono text-[0.68rem] text-fg-muted">
              src/data/trust.ts
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {VERIFIED_CREDIBILITY_SLOTS.map((slot) => (
              <div
                key={slot.id}
                className="border border-border-subtle bg-bg-primary/80 p-5"
              >
                <span className="font-mono text-[0.66rem] uppercase tracking-wider text-accent">
                  {t(slot.status)}
                </span>
                <h4 className="font-editorial mt-2.5 text-base font-semibold text-fg-primary">
                  {t(slot.category)}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-fg-muted">
                  {t(slot.guidance)}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
        )}
      </div>
    </section>
  );
}
