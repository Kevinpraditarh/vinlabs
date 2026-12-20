"use client";

import React from "react";
import { ArrowDownRight, ArrowUpRight, Compass, Cpu, Gauge } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useApp } from "@/context/AppContext";
import { HERO_COPY } from "@/data/site";
import { HeroEcosystemVisual } from "@/components/sections/HeroEcosystemVisual";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function HeroSection() {
  const { locale, t } = useApp();
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-border-subtle bg-tech-grid pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40"
    >
      {/* Subtle architectural spotlight — no purple-blue gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-[540px] w-[540px] -translate-y-1/3 translate-x-1/4 rounded-full opacity-55 blur-[120px]"
        style={{ background: "radial-gradient(circle, var(--glow-lime), transparent 70%)" }}
      />

      <div className="relative mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        {/* Top Metadata Bar */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-4 font-mono text-[0.72rem] uppercase tracking-[0.2em] text-fg-muted">
          <div className="flex items-center gap-3">
            <span className="inline-block h-2 w-2 bg-[#D7FF64]" />
            <span className="text-fg-primary">{t(HERO_COPY.eyebrow)}</span>
          </div>
          <div className="hidden sm:block">{t(HERO_COPY.systemStatus)}</div>
        </div>

        {/* Main Asymmetric 12-Col Hero Composition */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1 className="font-editorial text-[clamp(2.65rem,6.4vw,5.4rem)] font-semibold leading-[0.98] text-fg-primary">
                <span className="block">{t(HERO_COPY.headlineLine1)}</span>
                <span className="mt-2 block text-fg-primary">
                  {locale === "id" ? (
                    <>
                      Building{" "}
                      <span className="relative inline-block">
                        <span className="relative z-10">What’s Next.</span>
                        <span
                          aria-hidden="true"
                          className="absolute right-0 bottom-1 left-0 h-2.5 bg-[#D7FF64]/30 sm:h-3.5"
                        />
                      </span>
                    </>
                  ) : (
                    <>
                      Building{" "}
                      <span className="relative inline-block">
                        <span className="relative z-10">What’s Next.</span>
                        <span
                          aria-hidden="true"
                          className="absolute right-0 bottom-1 left-0 h-2.5 bg-[#D7FF64]/30 sm:h-3.5"
                        />
                      </span>
                    </>
                  )}
                </span>
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-relaxed text-fg-secondary sm:text-lg lg:text-[1.15rem]">
                {t(HERO_COPY.subheadline)}
              </p>

              {/* Hero CTAs */}
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <MagneticButton
                  href="/#contact"
                  className="badge-lime inline-flex items-center gap-3 px-7 py-4 text-sm font-semibold tracking-wide transition-opacity hover:opacity-90"
                >
                  <span>{t(HERO_COPY.primaryCta)}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </MagneticButton>

                <MagneticButton
                  href="/#capabilities"
                  className="inline-flex items-center gap-3 border border-border-strong bg-bg-surface/65 px-7 py-4 text-sm font-medium text-fg-primary transition-colors hover:border-[#D7FF64] hover:bg-bg-surface"
                >
                  <span>{t(HERO_COPY.secondaryCta)}</span>
                  <ArrowDownRight className="h-4 w-4 text-fg-muted" />
                </MagneticButton>
              </div>
            </motion.div>

            {/* Quick Interactive Pathways Strip */}
            <div className="mt-14 grid grid-cols-1 gap-px border border-border-subtle bg-border-subtle sm:grid-cols-3">
              <a
                href="#digital-universe"
                className="group flex flex-col justify-between bg-bg-primary/95 p-4 transition-colors hover:bg-bg-surface"
              >
                <div className="flex items-center justify-between">
                  <Cpu className="h-4 w-4 text-fg-muted transition-colors group-hover:text-accent" />
                  <span className="font-mono text-[0.65rem] text-fg-muted">INTERACTIVE</span>
                </div>
                <div className="mt-4">
                  <div className="text-sm font-semibold text-fg-primary">
                    {locale === "id" ? "Vinslab Digital Universe" : "Vinslab Digital Universe"}
                  </div>
                  <div className="mt-0.5 text-xs text-fg-muted">
                    {locale === "id" ? "Peta ekosistem teknologi" : "Explore connected domains"}
                  </div>
                </div>
              </a>

              <a
                href="#solution-explorer"
                className="group flex flex-col justify-between bg-bg-primary/95 p-4 transition-colors hover:bg-bg-surface"
              >
                <div className="flex items-center justify-between">
                  <Compass className="h-4 w-4 text-fg-muted transition-colors group-hover:text-accent" />
                  <span className="font-mono text-[0.65rem] text-fg-muted">CONFIGURATOR</span>
                </div>
                <div className="mt-4">
                  <div className="text-sm font-semibold text-fg-primary">
                    {locale === "id" ? "Solution Explorer" : "Solution Explorer"}
                  </div>
                  <div className="mt-0.5 text-xs text-fg-muted">
                    {locale === "id" ? "Rancang rekomendasi solusi" : "Build your solution scope"}
                  </div>
                </div>
              </a>

              <a
                href="#assessment"
                className="group flex flex-col justify-between bg-bg-primary/95 p-4 transition-colors hover:bg-bg-surface"
              >
                <div className="flex items-center justify-between">
                  <Gauge className="h-4 w-4 text-fg-muted transition-colors group-hover:text-accent" />
                  <span className="font-mono text-[0.65rem] text-fg-muted">DIAGNOSTIC</span>
                </div>
                <div className="mt-4">
                  <div className="text-sm font-semibold text-fg-primary">
                    {locale === "id" ? "Asesmen Kematangan Digital" : "Digital Maturity Assessment"}
                  </div>
                  <div className="mt-0.5 text-xs text-fg-muted">
                    {locale === "id" ? "Skor indikatif + ekspor PDF" : "Indicative score + PDF brief"}
                  </div>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive 3D Ecosystem Visual */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <HeroEcosystemVisual />
          </div>
        </div>

        {/* Compact Production Proof Bar */}
        <div className="mt-14 border-t border-border-subtle pt-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <span className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-fg-muted">
              {locale === "id" ? "PENGALAMAN PRODUKSI NYATA" : "PROVEN PRODUCTION DELIVERY"}
            </span>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-xs text-fg-secondary">
              <a href="#projects" className="transition-colors hover:text-accent">
                Healthcare SIM RS &amp; BPJS
              </a>
              <span className="text-border-strong">/</span>
              <a href="#projects" className="transition-colors hover:text-accent">
                Flutter &amp; Golang Mobile
              </a>
              <span className="text-border-strong">/</span>
              <a href="#projects" className="transition-colors hover:text-accent">
                Enterprise Mini ERP
              </a>
              <span className="text-border-strong">/</span>
              <a href="#projects" className="transition-colors hover:text-accent">
                Network &amp; Security
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
