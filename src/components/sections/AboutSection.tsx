"use client";

import React from "react";
import { Check, Terminal } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { ABOUT_COPY } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";

export function AboutSection() {
  const { t } = useApp();

  return (
    <section id="about" className="relative border-b border-border-subtle py-24 sm:py-32">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        {/* Editorial Opening Row */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-fg-muted">
              {t(ABOUT_COPY.eyebrow)}
            </p>
            <div className="mt-6 border-l-2 border-[#D7FF64] pl-5">
              <p className="font-mono text-[0.7rem] uppercase tracking-[0.18em] text-fg-muted">
                {t(ABOUT_COPY.philosophy.label)}
              </p>
              <p className="font-editorial mt-2 text-xl font-semibold text-fg-primary">
                {t(ABOUT_COPY.philosophy.title)}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-fg-muted">
                {t(ABOUT_COPY.philosophy.body)}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-8">
            <h2 className="font-editorial text-3xl font-semibold leading-[1.12] text-fg-primary sm:text-5xl">
              {t(ABOUT_COPY.headline)}
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 text-base leading-relaxed text-fg-secondary md:grid-cols-2">
              {ABOUT_COPY.overviewParagraphs.map((paragraph, idx) => (
                <p key={idx}>{t(paragraph)}</p>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Vision & Mission Architectural Split */}
        <Reveal delay={0.12} className="mt-16 grid grid-cols-1 gap-px border border-border-subtle bg-border-subtle lg:grid-cols-12">
          <div className="bg-bg-surface/60 p-8 sm:p-10 lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-fg-muted">
              {t(ABOUT_COPY.vision.label)}
            </span>
            <p className="font-editorial mt-4 text-2xl font-medium leading-snug text-fg-primary">
              {t(ABOUT_COPY.vision.text)}
            </p>
          </div>
          <div className="bg-bg-primary p-8 sm:p-10 lg:col-span-7">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-fg-muted">
              {t(ABOUT_COPY.mission.label)}
            </span>
            <ul className="mt-5 space-y-4">
              {ABOUT_COPY.mission.items.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3.5 text-sm leading-relaxed text-fg-secondary sm:text-base">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center border border-border-strong font-mono text-[0.65rem] text-fg-primary">
                    0{idx + 1}
                  </span>
                  <span>{t(item)}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Engineering Principles Grid */}
        <div className="mt-20">
          <div className="mb-8 flex items-center justify-between border-b border-border-subtle pb-4">
            <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-fg-muted">
              <Terminal className="h-3.5 w-3.5" />
              <span>{t({ id: "PRINSIP REKAYASA VINLABS", en: "VINLABS ENGINEERING PRINCIPLES" })}</span>
            </div>
            <span className="font-mono text-xs text-fg-muted">04 CORE STANDARDS</span>
          </div>

          <div className="grid grid-cols-1 gap-px border border-border-subtle bg-border-subtle md:grid-cols-2 lg:grid-cols-4">
            {ABOUT_COPY.principles.map((principle, idx) => (
              <Reveal
                key={principle.code}
                delay={idx * 0.05}
                className="flex flex-col justify-between bg-bg-primary p-7 transition-colors hover:bg-bg-surface/65"
              >
                <div>
                  <span className="font-mono text-xs text-fg-muted">{principle.code}</span>
                  <h3 className="font-editorial mt-4 text-lg font-semibold text-fg-primary">
                    {t(principle.title)}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-fg-muted">
                    {t(principle.description)}
                  </p>
                </div>
                <div className="mt-8 h-px w-8 bg-[#D7FF64]/70" />
              </Reveal>
            ))}
          </div>
        </div>

        {/* Why Partner With Vinlabs */}
        <Reveal delay={0.1} className="mt-16 border border-border-subtle bg-bg-surface/40 p-8 sm:p-10">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-fg-muted">
            {t(ABOUT_COPY.whyVinlabs.label)}
          </p>
          <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-3">
            {ABOUT_COPY.whyVinlabs.points.map((point, idx) => (
              <div key={idx} className="flex items-start gap-3.5">
                <span className="badge-lime mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
                  <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                </span>
                <div>
                  <h3 className="font-editorial text-base font-semibold text-fg-primary">
                    {t(point.title)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                    {t(point.detail)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
        {/* Leadership & Engineering Practice */}
        <Reveal delay={0.12} className="mt-10 border border-border-subtle bg-bg-primary p-8 sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                {t({ id: "LEADERSHIP // PRINCIPAL ENGINEER", en: "LEADERSHIP // PRINCIPAL ENGINEER" })}
              </p>
              <h3 className="font-editorial mt-3 text-2xl font-semibold text-fg-primary">
                M. Kevin Pradita Ramadhan Hidayat
              </h3>
              <p className="mt-1 font-mono text-xs text-fg-muted">
                {t({
                  id: "Founder & Software Engineer · Surabaya, Jawa Timur",
                  en: "Founder & Software Engineer · Surabaya, East Java",
                })}
              </p>
            </div>
            <div className="space-y-4 lg:col-span-8">
              <p className="text-sm leading-relaxed text-fg-secondary sm:text-base">
                {t({
                  id: "Lulusan Terbaik Teknik Informatika Universitas Wijaya Kusuma Surabaya (IPK 3.65/4.00) dengan rekam jejak membangun sistem produksi lintas sektor—mulai dari Sistem Informasi Manajemen Rumah Sakit (SIM RS) terintegrasi BPJS, aplikasi mobile pasien & HRIS berbasis Flutter dan Golang, Mini ERP & pelaporan penjualan, hingga arsitektur jaringan enterprise (LAN/WAN, Firewall, VLAN, VPN).",
                  en: "Best Graduate in Informatics Engineering from Wijaya Kusuma University, Surabaya (GPA 3.65/4.00) with hands-on production delivery across healthcare, agribusiness, EdTech, and enterprise operations—spanning BPJS-integrated Hospital Information Systems (SIM RS), Flutter & Golang mobile apps, Mini ERP platforms, and enterprise network architecture (LAN/WAN, Firewall, VLAN, VPN).",
                })}
              </p>
              <div className="flex flex-wrap gap-2 font-mono text-[0.68rem] text-fg-muted">
                <span className="border border-border-subtle px-2.5 py-1">Best Graduate Informatics (2024)</span>
                <span className="border border-border-subtle px-2.5 py-1">Backend Engineering Certified — Ruangguru</span>
                <span className="border border-border-subtle px-2.5 py-1">Flutter · Golang · Laravel · Odoo · Next.js</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
