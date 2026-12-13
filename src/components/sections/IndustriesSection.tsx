"use client";

import React from "react";
import { Building2 } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { INDUSTRIES } from "@/data/industries";
import { Reveal } from "@/components/ui/Reveal";

export function IndustriesSection() {
  const { locale, t } = useApp();

  return (
    <section id="industries" className="relative border-b border-border-subtle py-24 sm:py-32">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="grid grid-cols-1 gap-8 pb-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-fg-muted">
              {locale === "id"
                ? "05 // SEKTOR INDUSTRI & FOKUS DOMAIN"
                : "05 // TARGET INDUSTRIES & DOMAIN FOCUS"}
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-semibold leading-[1.08] text-fg-primary sm:text-5xl">
              {locale === "id"
                ? "Arsitektur adaptif untuk dinamika lintas industri."
                : "Adaptable architectures engineered for sector-specific workflows."}
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-fg-muted sm:text-base">
              {locale === "id"
                ? "Daftar di bawah merepresentasikan industri target dan area fokus kapabilitas Vinlabs. Setiap solusi dirancang mengikuti regulasi, keamanan data, dan alur kerja spesifik di sektor Anda."
                : "The sectors below represent Vinlabs' target industries and domain capability focus. Each engagement is tailored to sector-specific operations, data governance, and compliance needs."}
            </p>
          </Reveal>
        </div>

        {/* 8-Sector Architectural Grid */}
        <div className="grid grid-cols-1 gap-px border border-border-subtle bg-border-subtle sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((industry, idx) => (
            <Reveal
              key={industry.id}
              delay={idx * 0.03}
              className="group flex flex-col justify-between bg-bg-primary p-6 transition-colors hover:bg-bg-surface/65 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-fg-muted">{industry.code}</span>
                  <span className="border border-border-subtle px-2 py-0.5 font-mono text-[0.62rem] uppercase tracking-wider text-fg-muted">
                    {t(industry.statusTag)}
                  </span>
                </div>

                <h3 className="font-editorial mt-5 text-xl font-semibold text-fg-primary transition-colors group-hover:text-fg-primary">
                  {t(industry.name)}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-fg-muted sm:text-sm">
                  {t(industry.focusSummary)}
                </p>
              </div>

              <div className="mt-6 border-t border-border-subtle pt-4">
                <ul className="space-y-1.5">
                  {industry.keySystems.map((sys, sIdx) => (
                    <li
                      key={sIdx}
                      className="flex items-center gap-2 font-mono text-[0.68rem] text-fg-secondary"
                    >
                      <span className="h-1 w-1 bg-[#D7FF64]" />
                      <span>{t(sys)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-2 font-mono text-[0.7rem] text-fg-muted">
          <Building2 className="h-3.5 w-3.5 shrink-0" />
          <span>
            {locale === "id"
              ? "Catatan: Kategori di atas adalah sektor fokus & potensi keahlian Vinlabs, bukan klaim daftar klien aktif tanpa verifikasi."
              : "Note: Categories above denote target industries and engineering capability areas, not unverified client endorsements."}
          </span>
        </div>
      </div>
    </section>
  );
}
