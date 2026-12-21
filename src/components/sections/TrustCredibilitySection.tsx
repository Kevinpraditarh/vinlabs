"use client";

import React from "react";
import { ShieldCheck } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { ENGINEERING_COMMITMENTS } from "@/data/trust";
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
                ? "Standar rekayasa, keamanan data, dan transparansi eksekusi yang kami terapkan pada setiap proyek untuk memastikan keandalan jangka panjang."
                : "The engineering standards, data security practices, and delivery transparency we uphold on every engagement."}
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
            <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {clients.map((client) => (
                <div
                  key={client.id}
                  className="flex h-24 items-center justify-center overflow-hidden border border-border-subtle bg-white px-4 py-2 text-center"
                >
                  {client.logoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={client.logoUrl}
                      alt={client.companyName}
                      className="max-h-20 max-w-full object-contain"
                    />
                  ) : (
                    <span className="font-editorial text-sm font-semibold text-[#101216]">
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

      </div>
    </section>
  );
}
