"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import { useApp } from "@/context/AppContext";
import type { ServiceItem } from "@/types/content";
import { Reveal } from "@/components/ui/Reveal";

export function ServicesIndexClient({ services }: { services: ServiceItem[] }) {
  const { locale, t } = useApp();

  return (
    <div className="pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 font-mono text-xs text-fg-muted">
          <Link href="/" className="hover:text-fg-primary">
            {locale === "id" ? "Beranda" : "Home"}
          </Link>
          <span>/</span>
          <span className="text-accent">{locale === "id" ? "Layanan" : "Services"}</span>
        </nav>

        {/* Header */}
        <div className="grid grid-cols-1 gap-8 border-b border-border-subtle pb-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
              {locale === "id"
                ? "LAYANAN & KAPABILITAS // SURABAYA & INDONESIA"
                : "SERVICES & CAPABILITIES // SURABAYA & INDONESIA"}
            </p>
            <h1 className="font-editorial mt-3 text-4xl font-semibold leading-[1.06] text-fg-primary sm:text-6xl">
              {locale === "id"
                ? "Solusi Rekayasa Perangkat Lunak untuk Setiap Fase Pertumbuhan Bisnis."
                : "Software Engineering Services for Every Stage of Enterprise Growth."}
            </h1>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-4">
            <p className="text-sm leading-relaxed text-fg-muted sm:text-base">
              {locale === "id"
                ? "Pilih layanan di bawah untuk melihat ruang lingkup teknis, skenario implementasi, tech stack, dan studi kasus terkait."
                : "Explore each service to inspect technical scope, real-world use cases, tech stack, and related case studies."}
            </p>
            <div className="mt-5">
              <Link
                href="/estimator"
                className="inline-flex items-center gap-2 bg-[#D7FF64] px-5 py-3 text-xs font-semibold text-[#101216] transition-opacity hover:opacity-90"
              >
                <span>{locale === "id" ? "Hitung Estimasi Biaya Proyek" : "Estimate Project Cost"}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>

        {/* Services Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-px border border-border-subtle bg-border-subtle md:grid-cols-2">
          {services.map((service, idx) => (
            <Reveal key={service.id} delay={idx * 0.04} className="h-full">
              <Link
                href={`/services/${service.slug}`}
                className="group flex h-full flex-col justify-between bg-bg-primary p-7 transition-colors hover:bg-bg-surface/60 sm:p-9"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-accent">
                      <Layers className="h-3.5 w-3.5" />
                      <span>{service.code}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-fg-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                  </div>

                  <h2 className="font-editorial mt-4 text-2xl font-semibold text-fg-primary group-hover:text-accent">
                    {t(service.title)}
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-fg-muted">
                    {t(service.shortDescription)}
                  </p>

                  <ul className="mt-6 space-y-2">
                    {service.capabilities.slice(0, 3).map((cap, cIdx) => (
                      <li key={cIdx} className="flex items-center gap-2.5 text-xs text-fg-secondary">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-accent" />
                        <span>{t(cap)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-border-subtle pt-5 font-mono text-xs text-fg-primary">
                  <span>{locale === "id" ? "Pelajari Detail Layanan" : "Explore Service Details"}</span>
                  <span className="text-accent">→</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
