"use client";

import React, { useState } from "react";
import { Cpu } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { TECHNOLOGY_ECOSYSTEM } from "@/data/technologies";
import { Reveal } from "@/components/ui/Reveal";

export function TechnologyEcosystemSection() {
  const { locale, t } = useApp();
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("all");

  const visibleCategories =
    selectedCategoryId === "all"
      ? TECHNOLOGY_ECOSYSTEM
      : TECHNOLOGY_ECOSYSTEM.filter((c) => c.id === selectedCategoryId);

  return (
    <section id="technology" className="relative border-b border-border-subtle py-24 sm:py-32">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="grid grid-cols-1 gap-8 pb-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-fg-muted">
              {locale === "id" ? "08B // EKOSISTEM TEKNOLOGI" : "08B // TECHNOLOGY ECOSYSTEM"}
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-semibold leading-[1.08] text-fg-primary sm:text-5xl">
              {locale === "id"
                ? "Tumpukan teknologi modern yang dipilih berdasarkan keandalan, bukan sekadar tren."
                : "Modern engineering stacks chosen for long-term reliability, not passing trends."}
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-fg-muted sm:text-base">
              {locale === "id"
                ? "Setiap teknologi dipilih berdasarkan stabilitas produksi, keamanan, kemudahan pemeliharaan jangka panjang, dan kesesuaian dengan kebutuhan sistem Anda."
                : "Every technology is selected for production stability, security, long-term maintainability, and fit with your operational architecture."}
            </p>
          </Reveal>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={locale === "id" ? "Filter kategori teknologi" : "Technology category filter"}
          className="mb-8 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategoryId === "all"}
            onClick={() => setSelectedCategoryId("all")}
            className={`border px-3.5 py-2 font-mono text-xs transition-colors ${
              selectedCategoryId === "all"
                ? "badge-lime border-[#D7FF64] font-semibold"
                : "border-border-subtle bg-bg-primary text-fg-secondary hover:border-border-strong hover:text-fg-primary"
            }`}
          >
            {locale === "id" ? "SEMUA KATEGORI (08)" : "ALL CATEGORIES (08)"}
          </button>
          {TECHNOLOGY_ECOSYSTEM.map((cat) => {
            const active = selectedCategoryId === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategoryId(cat.id)}
                className={`border px-3.5 py-2 font-mono text-xs transition-colors ${
                  active
                    ? "badge-lime border-[#D7FF64] font-semibold"
                    : "border-border-subtle bg-bg-primary text-fg-secondary hover:border-border-strong hover:text-fg-primary"
                }`}
              >
                {t(cat.name)}
              </button>
            );
          })}
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 gap-px border border-border-subtle bg-border-subtle md:grid-cols-2 lg:grid-cols-4">
          {visibleCategories.map((category) => (
            <div
              key={category.id}
              className="flex flex-col justify-between bg-bg-primary p-6 transition-colors hover:bg-bg-surface/40"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-xs text-fg-muted">
                  <span>{category.code}</span>
                  <Cpu className="h-3.5 w-3.5 text-accent" />
                </div>
                <h3 className="font-editorial mt-3 text-lg font-semibold text-fg-primary">
                  {t(category.name)}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-fg-muted">
                  {t(category.note)}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {category.items.map((tech) => (
                    <li
                      key={tech.name}
                      className="flex items-center gap-3 border border-border-subtle bg-bg-surface/35 px-3 py-2.5"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-border-strong bg-bg-primary font-mono text-[0.68rem] font-bold text-accent">
                        {tech.badge}
                      </span>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold text-fg-primary">
                          {tech.name}
                        </div>
                        <div className="truncate text-[0.7rem] text-fg-muted">
                          {t(tech.role)}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
