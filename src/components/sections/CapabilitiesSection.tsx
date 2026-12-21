"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { SERVICES } from "@/data/services";
import type { ServiceItem } from "@/types/content";
import { Reveal } from "@/components/ui/Reveal";

function CapabilitySchematic({ type }: { type: ServiceItem["visualType"] }) {
  switch (type) {
    case "custom-software":
      return (
        <svg viewBox="0 0 260 150" className="h-full w-full" aria-hidden="true">
          <rect x="18" y="22" width="84" height="46" fill="none" stroke="currentColor" strokeOpacity="0.45" />
          <rect x="158" y="22" width="84" height="46" fill="none" stroke="currentColor" strokeOpacity="0.45" />
          <rect x="88" y="88" width="84" height="42" fill="none" stroke="#D7FF64" strokeWidth="1.5" />
          <path d="M102 45 H158 M60 68 V109 H88 M200 68 V109 H172" fill="none" stroke="currentColor" strokeOpacity="0.5" strokeDasharray="3 3" />
          <circle cx="130" cy="45" r="4" fill="#D7FF64" />
          <text x="28" y="49" fill="currentColor" fontSize="9" fontFamily="monospace" opacity="0.8">DOMAIN_CORE</text>
          <text x="168" y="49" fill="currentColor" fontSize="9" fontFamily="monospace" opacity="0.8">SERVICE_API</text>
          <text x="99" y="113" fill="#D7FF64" fontSize="9" fontFamily="monospace">MODULAR_OS</text>
        </svg>
      );
    case "web-app":
      return (
        <svg viewBox="0 0 260 150" className="h-full w-full" aria-hidden="true">
          <rect x="20" y="18" width="220" height="114" fill="none" stroke="currentColor" strokeOpacity="0.4" />
          <line x1="20" y1="38" x2="240" y2="38" stroke="currentColor" strokeOpacity="0.3" />
          <circle cx="34" cy="28" r="2.5" fill="#D7FF64" />
          <circle cx="44" cy="28" r="2.5" fill="currentColor" opacity="0.4" />
          <rect x="32" y="50" width="76" height="68" fill="none" stroke="currentColor" strokeOpacity="0.3" />
          <rect x="120" y="50" width="108" height="30" fill="none" stroke="#D7FF64" strokeWidth="1.4" />
          <rect x="120" y="88" width="50" height="30" fill="none" stroke="currentColor" strokeOpacity="0.35" />
          <rect x="178" y="88" width="50" height="30" fill="none" stroke="currentColor" strokeOpacity="0.35" />
        </svg>
      );
    case "mobile-app":
      return (
        <svg viewBox="0 0 260 150" className="h-full w-full" aria-hidden="true">
          <rect x="94" y="14" width="72" height="122" rx="6" fill="none" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.3" />
          <line x1="118" y1="24" x2="142" y2="24" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.5" />
          <rect x="104" y="38" width="52" height="28" fill="none" stroke="#D7FF64" strokeWidth="1.4" />
          <rect x="104" y="74" width="52" height="44" fill="none" stroke="currentColor" strokeOpacity="0.3" />
          <path d="M40 75 H86 M174 75 H220" stroke="#D7FF64" strokeDasharray="3 4" />
          <circle cx="40" cy="75" r="4" fill="currentColor" opacity="0.5" />
          <circle cx="220" cy="75" r="4" fill="#D7FF64" />
        </svg>
      );
    case "enterprise-integration":
      return (
        <svg viewBox="0 0 260 150" className="h-full w-full" aria-hidden="true">
          <circle cx="130" cy="75" r="24" fill="none" stroke="#D7FF64" strokeWidth="1.6" />
          <circle cx="44" cy="36" r="14" fill="none" stroke="currentColor" strokeOpacity="0.45" />
          <circle cx="216" cy="36" r="14" fill="none" stroke="currentColor" strokeOpacity="0.45" />
          <circle cx="44" cy="114" r="14" fill="none" stroke="currentColor" strokeOpacity="0.45" />
          <circle cx="216" cy="114" r="14" fill="none" stroke="currentColor" strokeOpacity="0.45" />
          <path d="M58 42 L108 66 M202 42 L152 66 M58 108 L108 84 M202 108 L152 84" stroke="currentColor" strokeOpacity="0.5" />
          <text x="118" y="78" fill="#D7FF64" fontSize="9" fontFamily="monospace">HUB</text>
        </svg>
      );
    case "ai-automation":
      return (
        <svg viewBox="0 0 260 150" className="h-full w-full" aria-hidden="true">
          <polygon points="130,18 182,48 182,102 130,132 78,102 78,48" fill="none" stroke="currentColor" strokeOpacity="0.4" />
          <polygon points="130,38 164,58 164,92 130,112 96,92 96,58" fill="none" stroke="#D7FF64" strokeWidth="1.5" />
          <circle cx="130" cy="75" r="7" fill="#D7FF64" />
          <line x1="28" y1="75" x2="78" y2="75" stroke="currentColor" strokeOpacity="0.5" strokeDasharray="3 3" />
          <line x1="182" y1="75" x2="232" y2="75" stroke="#D7FF64" strokeDasharray="3 3" />
        </svg>
      );
    case "cloud-infra":
      return (
        <svg viewBox="0 0 260 150" className="h-full w-full" aria-hidden="true">
          <rect x="34" y="24" width="192" height="24" fill="none" stroke="currentColor" strokeOpacity="0.45" />
          <rect x="34" y="62" width="192" height="24" fill="none" stroke="#D7FF64" strokeWidth="1.4" />
          <rect x="34" y="100" width="192" height="24" fill="none" stroke="currentColor" strokeOpacity="0.45" />
          <circle cx="52" cy="36" r="3" fill="currentColor" opacity="0.6" />
          <circle cx="52" cy="74" r="3.5" fill="#D7FF64" />
          <circle cx="52" cy="112" r="3" fill="currentColor" opacity="0.6" />
          <line x1="196" y1="36" x2="214" y2="36" stroke="currentColor" strokeOpacity="0.5" />
          <line x1="184" y1="74" x2="214" y2="74" stroke="#D7FF64" />
          <line x1="196" y1="112" x2="214" y2="112" stroke="currentColor" strokeOpacity="0.5" />
        </svg>
      );
    case "product-design":
      return (
        <svg viewBox="0 0 260 150" className="h-full w-full" aria-hidden="true">
          <rect x="32" y="24" width="90" height="102" fill="none" stroke="currentColor" strokeOpacity="0.45" />
          <circle cx="176" cy="75" r="44" fill="none" stroke="#D7FF64" strokeWidth="1.5" />
          <line x1="32" y1="75" x2="220" y2="75" stroke="currentColor" strokeOpacity="0.25" strokeDasharray="3 4" />
          <rect x="154" y="53" width="44" height="44" fill="none" stroke="currentColor" strokeOpacity="0.5" />
        </svg>
      );
    case "it-consulting":
      return (
        <svg viewBox="0 0 260 150" className="h-full w-full" aria-hidden="true">
          <path d="M30 116 L88 86 L150 96 L224 34" fill="none" stroke="#D7FF64" strokeWidth="1.8" />
          <circle cx="30" cy="116" r="4" fill="currentColor" />
          <circle cx="88" cy="86" r="4" fill="currentColor" />
          <circle cx="150" cy="96" r="4" fill="currentColor" />
          <circle cx="224" cy="34" r="5" fill="#D7FF64" />
          <line x1="30" y1="130" x2="230" y2="130" stroke="currentColor" strokeOpacity="0.3" />
          <line x1="30" y1="22" x2="30" y2="130" stroke="currentColor" strokeOpacity="0.3" />
        </svg>
      );
  }
}

export function CapabilitiesSection({ services = SERVICES }: { services?: ServiceItem[] }) {
  const { locale, t, navigateToContactWithPrefill } = useApp();
  const list = services.length > 0 ? services : SERVICES;
  const [activeId, setActiveId] = useState<string>(list[0].id);

  const activeService = list.find((s) => s.id === activeId) || list[0];

  const handleServiceInquiry = (service: ServiceItem) => {
    navigateToContactWithPrefill({
      source: "capability",
      category: service.title.en,
      description:
        locale === "id"
          ? `Tertarik mendiskusikan kapabilitas: ${service.title.id}.`
          : `Interested in discussing capability: ${service.title.en}.`,
    });
  };

  return (
    <section id="capabilities" className="relative border-b border-border-subtle py-24 sm:py-32">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-8 pb-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-fg-muted">
              {locale === "id" ? "02 // KAPABILITAS & LAYANAN" : "02 // OUR CAPABILITIES"}
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-semibold leading-[1.08] text-fg-primary sm:text-5xl">
              {locale === "id"
                ? "Rekayasa end-to-end dari fondasi arsitektur hingga pengalaman pengguna."
                : "End-to-end engineering from core architecture to refined digital products."}
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-fg-muted sm:text-base">
              {locale === "id"
                ? "Pilih setiap kapabilitas di bawah untuk meninjau permasalahan bisnis yang diselesaikan serta cakupan teknis yang dapat disesuaikan dengan kebutuhan organisasi Anda."
                : "Select any capability below to inspect the operational problems it resolves and the modular engineering scope tailored to your organization."}
            </p>
          </Reveal>
        </div>

        {/* Interactive Split Showcase */}
        <div className="grid grid-cols-1 border border-border-subtle lg:grid-cols-12">
          {/* Left Rail: Service Index */}
          <div
            role="tablist"
            aria-label={locale === "id" ? "Daftar kapabilitas Vinslab" : "Vinslab capabilities list"}
            className="divide-y divide-border-subtle border-b border-border-subtle lg:col-span-5 lg:border-r lg:border-b-0"
          >
            {list.map((service) => {
              const isSelected = service.id === activeService.id;
              return (
                <button
                  key={service.id}
                  id={`cap-tab-${service.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={`cap-panel-${service.id}`}
                  onClick={() => setActiveId(service.id)}
                  className={`group flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors ${
                    isSelected
                      ? "bg-bg-surface text-fg-primary"
                      : "bg-bg-primary text-fg-secondary hover:bg-bg-surface/45 hover:text-fg-primary"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`font-mono text-xs ${
                        isSelected ? "text-accent" : "text-fg-muted"
                      }`}
                    >
                      {service.code}
                    </span>
                    <span className="font-editorial text-base font-medium sm:text-lg">
                      {t(service.title)}
                    </span>
                  </div>
                  <span
                    className={`h-2 w-2 shrink-0 transition-all ${
                      isSelected
                        ? "scale-100 bg-[#D7FF64]"
                        : "scale-75 bg-border-strong group-hover:bg-fg-muted"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right Inspection Panel */}
          <div
            id={`cap-panel-${activeService.id}`}
            role="tabpanel"
            aria-labelledby={`cap-tab-${activeService.id}`}
            className="flex flex-col justify-between bg-bg-surface/35 p-6 sm:p-10 lg:col-span-7"
          >
            <div>
              {/* Top Visual Schematic & Code */}
              <div className="grid grid-cols-1 gap-6 border-b border-border-subtle pb-8 sm:grid-cols-12 sm:items-center">
                <div className="sm:col-span-7">
                  <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-fg-muted">
                    <Layers className="h-3.5 w-3.5" />
                    <span>{activeService.code} {"//"} SERVICE MODULE</span>
                  </div>
                  <h3 className="font-editorial mt-3 text-2xl font-semibold text-fg-primary sm:text-3xl">
                    {t(activeService.title)}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-fg-secondary sm:text-base">
                    {t(activeService.shortDescription)}
                  </p>
                </div>
                <div className="h-36 border border-border-subtle bg-bg-primary/90 p-3 text-fg-primary sm:col-span-5">
                  <CapabilitySchematic type={activeService.visualType} />
                </div>
              </div>

              {/* Problems Solved */}
              <div className="mt-8">
                <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
                  {locale === "id" ? "Tantangan Bisnis yang Diselesaikan" : "Business Problems Solved"}
                </h4>
                <ul className="mt-4 space-y-3">
                  {activeService.problemsSolved.map((problem, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-fg-secondary">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#D7FF64]" />
                      <span>{t(problem)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technology Capabilities */}
              <div className="mt-8">
                <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
                  {locale === "id" ? "Kapabilitas Teknis" : "Engineering Capabilities"}
                </h4>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {activeService.capabilities.map((cap, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 border border-border-subtle bg-bg-primary/70 px-4 py-3 text-sm text-fg-primary"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" />
                      <span>{t(cap)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom CTA */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-6">
              <Link
                href={`/services/${activeService.slug}`}
                className="inline-flex items-center gap-2 border border-border-strong bg-bg-primary px-4 py-3 font-mono text-xs font-medium text-fg-primary transition-colors hover:border-[#D7FF64] hover:text-accent"
              >
                <span>{locale === "id" ? "Detail Lengkap Layanan" : "Full Service Specification"}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <button
                type="button"
                onClick={() => handleServiceInquiry(activeService)}
                className="badge-lime inline-flex items-center gap-2.5 px-5 py-3 text-sm font-semibold transition-opacity hover:opacity-90"
              >
                <span>{t(activeService.ctaLabel)}</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
