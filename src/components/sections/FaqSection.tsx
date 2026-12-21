"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { FAQ_ITEMS } from "@/data/faq";
import { Reveal } from "@/components/ui/Reveal";

export function FaqSection() {
  const { locale, t } = useApp();
  const [openCode, setOpenCode] = useState<string>("Q-01");

  return (
    <section id="faq" className="relative border-b border-border-subtle py-24 sm:py-28">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Sticky Editorial Heading */}
          <Reveal className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-fg-muted">
              {locale === "id" ? "11 // PERTANYAAN UMUM (FAQ)" : "11 // FREQUENTLY ASKED QUESTIONS"}
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-semibold leading-[1.08] text-fg-primary sm:text-4xl">
              {locale === "id"
                ? "Informasi penting sebelum memulai proyek bersama Vinslab."
                : "Key answers before starting your digital engineering project."}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-fg-muted sm:text-base">
              {locale === "id"
                ? "Transparansi seputar layanan software house Surabaya, cakupan nasional, estimasi anggaran, hingga standar keamanan sistem."
                : "Clear answers covering our Surabaya & nationwide capabilities, project cost estimation, enterprise experience, and security standards."}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/estimator"
                className="inline-flex items-center gap-2 bg-[#D7FF64] px-5 py-3 text-xs font-semibold text-[#101216] transition-opacity hover:opacity-90"
              >
                <span>
                  {locale === "id" ? "Coba Kalkulator Estimasi" : "Try Cost Estimator"}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 border border-border-strong px-5 py-3 text-xs font-semibold text-fg-primary transition-colors hover:border-[#D7FF64]"
              >
                <span>{locale === "id" ? "Tanya Tim Kami" : "Ask Our Team"}</span>
              </a>
            </div>
          </Reveal>

          {/* Right Expandable Accordion */}
          <div className="divide-y divide-border-subtle border-y border-border-subtle lg:col-span-7">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openCode === item.code;
              return (
                <div key={item.code} className="bg-bg-primary">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenCode(isOpen ? "" : item.code)}
                    className="flex w-full items-start justify-between gap-4 py-6 text-left transition-colors hover:text-accent"
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={`mt-1 font-mono text-xs ${
                          isOpen ? "text-accent" : "text-fg-muted"
                        }`}
                      >
                        {item.code}
                      </span>
                      <span className="font-editorial text-base font-semibold leading-snug text-fg-primary sm:text-lg">
                        {t(item.question)}
                      </span>
                    </div>
                    <span
                      className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center border transition-colors ${
                        isOpen
                          ? "border-[#D7FF64] bg-[#D7FF64] text-[#101216]"
                          : "border-border-subtle text-fg-muted"
                      }`}
                    >
                      {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pb-6 pl-11 pr-6 text-sm leading-relaxed text-fg-muted sm:text-[15px]">
                      {t(item.answer)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
