"use client";

import React, { useState } from "react";
import { useApp } from "@/context/AppContext";
import { PROCESS_STEPS } from "@/data/process";
import { Reveal } from "@/components/ui/Reveal";

export function ProcessSection() {
  const { locale, t } = useApp();
  const [activeIndex, setActiveIndex] = useState(0);
  const progressPercent = ((activeIndex + 1) / PROCESS_STEPS.length) * 100;

  return (
    <section id="process" className="relative border-b border-border-subtle py-24 sm:py-32">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="grid grid-cols-1 gap-8 pb-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-fg-muted">
              {locale === "id" ? "08 // PROSES PENGEMBANGAN" : "08 // OUR PROCESS"}
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-semibold leading-[1.08] text-fg-primary sm:text-5xl">
              {locale === "id"
                ? "Enam tahap terstruktur dari penemuan masalah hingga evolusi sistem."
                : "Six disciplined stages from discovery to long-term evolution."}
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between font-mono text-xs text-fg-muted">
                <span>
                  {locale === "id" ? "TAHAP AKTIF" : "ACTIVE STAGE"}:{" "}
                  <strong className="text-fg-primary">
                    {PROCESS_STEPS[activeIndex].number} — {t(PROCESS_STEPS[activeIndex].title)}
                  </strong>
                </span>
                <span>{Math.round(progressPercent)}%</span>
              </div>
              <div className="h-1.5 w-full bg-bg-surface">
                <div
                  className="h-full bg-[#D7FF64] transition-all duration-500 ease-out"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>
          </Reveal>
        </div>

        {/* 6-Step Interactive Grid */}
        <div className="grid grid-cols-1 gap-px border border-border-subtle bg-border-subtle md:grid-cols-2 lg:grid-cols-3">
          {PROCESS_STEPS.map((step, idx) => {
            const isActive = idx === activeIndex;
            const isCompleted = idx <= activeIndex;
            return (
              <button
                key={step.number}
                type="button"
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`group flex flex-col justify-between p-7 text-left transition-colors sm:p-8 ${
                  isActive
                    ? "bg-bg-surface"
                    : "bg-bg-primary hover:bg-bg-surface/55"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-sm font-semibold ${
                        isCompleted ? "text-accent" : "text-fg-muted"
                      }`}
                    >
                      {step.number}
                    </span>
                    <span
                      className={`h-2 w-8 transition-colors ${
                        isActive
                          ? "bg-[#D7FF64]"
                          : isCompleted
                          ? "bg-[#D7FF64]/35"
                          : "bg-border-subtle"
                      }`}
                    />
                  </div>

                  <h3 className="font-editorial mt-6 text-2xl font-semibold text-fg-primary">
                    {t(step.title)}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-fg-secondary">
                    {t(step.summary)}
                  </p>
                </div>

                <div className="mt-7 border-t border-border-subtle pt-4">
                  <span className="block font-mono text-[0.65rem] uppercase tracking-[0.16em] text-fg-muted">
                    {locale === "id" ? "Keluaran Utama" : "Key Deliverables"}
                  </span>
                  <ul className="mt-2 space-y-1.5">
                    {step.deliverables.map((del, dIdx) => (
                      <li key={dIdx} className="flex items-center gap-2 text-xs text-fg-muted">
                        <span className="h-1 w-1 bg-[#D7FF64]" />
                        <span>{t(del)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
