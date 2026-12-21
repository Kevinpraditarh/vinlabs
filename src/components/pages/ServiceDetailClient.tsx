"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Calculator,
  CheckCircle2,
  Layers,
  Minus,
  Plus,
  ShieldCheck,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import type { ServiceItem } from "@/types/content";
import type { PublicProjectItem } from "@/lib/cms";
import type { ServiceSeoProfile } from "@/data/service-seo";
import { Reveal } from "@/components/ui/Reveal";

export function ServiceDetailClient({
  service,
  seoProfile,
  allServices,
  relatedProjects,
}: {
  service: ServiceItem;
  seoProfile: ServiceSeoProfile | null;
  allServices: ServiceItem[];
  relatedProjects: PublicProjectItem[];
}) {
  const { locale, t, navigateToContactWithPrefill } = useApp();
  const [openFaq, setOpenFaq] = useState<number>(0);

  const otherServices = allServices.filter((s) => s.slug !== service.slug);

  const handleConsultClick = () => {
    navigateToContactWithPrefill({
      source: "capability",
      category: service.title.en,
      description:
        locale === "id"
          ? `Halo Tim Vinslab, saya ingin berkonsultasi mengenai layanan ${service.title.id}.`
          : `Hello Vinslab Team, I would like to discuss ${service.title.en}.`,
    });
  };

  return (
    <div className="pt-28 pb-24 sm:pt-36">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-2 font-mono text-xs text-fg-muted"
        >
          <Link href="/" className="hover:text-fg-primary">
            {locale === "id" ? "Beranda" : "Home"}
          </Link>
          <span>/</span>
          <Link href="/services" className="hover:text-fg-primary">
            {locale === "id" ? "Layanan" : "Services"}
          </Link>
          <span>/</span>
          <span className="text-accent">{t(service.title)}</span>
        </nav>

        {/* Hero Section */}
        <div className="grid grid-cols-1 gap-10 border-b border-border-subtle pb-14 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent">
              <Layers className="h-3.5 w-3.5" />
              <span>
                {service.code} {"//"} {t(service.title)}
              </span>
            </div>
            <h1 className="font-editorial mt-4 text-3xl font-semibold leading-[1.08] text-fg-primary sm:text-5xl">
              {seoProfile
                ? locale === "id"
                  ? seoProfile.headlineId
                  : seoProfile.headlineEn
                : t(service.title)}
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-fg-secondary sm:text-lg">
              {t(service.shortDescription)}
            </p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-4">
            <div className="border border-border-strong bg-bg-surface/40 p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">
                {locale === "id" ? "SURABAYA & SELURUH INDONESIA" : "SURABAYA & NATIONWIDE"}
              </p>
              <p className="mt-2 text-sm text-fg-secondary">
                {locale === "id"
                  ? "Diskusikan kebutuhan teknis atau simulasikan anggaran proyek Anda secara transparan."
                  : "Discuss technical scope with our engineers or simulate your project budget transparently."}
              </p>
              <div className="mt-5 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={handleConsultClick}
                  className="inline-flex w-full items-center justify-center gap-2 bg-[#D7FF64] px-5 py-3 text-xs font-semibold text-[#101216] transition-opacity hover:opacity-90"
                >
                  <span>{t(service.ctaLabel)}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <Link
                  href="/estimator"
                  className="inline-flex w-full items-center justify-center gap-2 border border-border-strong bg-bg-primary px-5 py-3 text-xs font-semibold text-fg-primary transition-colors hover:border-[#D7FF64]"
                >
                  <Calculator className="h-3.5 w-3.5 text-accent" />
                  <span>{locale === "id" ? "Hitung Estimasi Biaya" : "Estimate Cost & Timeline"}</span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Problems Solved & Capabilities */}
        <div className="mt-14 grid grid-cols-1 gap-px border border-border-subtle bg-border-subtle lg:grid-cols-12">
          <Reveal className="bg-bg-primary p-7 sm:p-10 lg:col-span-5">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              {locale === "id" ? "01 // TANTANGAN YANG DISELESAIKAN" : "01 // PROBLEMS WE SOLVE"}
            </h2>
            <ul className="mt-6 space-y-4">
              {service.problemsSolved.map((problem, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-fg-secondary">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#D7FF64]" />
                  <span>{t(problem)}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.06} className="bg-bg-surface/30 p-7 sm:p-10 lg:col-span-7">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
              {locale === "id" ? "02 // KAPABILITAS REKAYASA" : "02 // ENGINEERING CAPABILITIES"}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {service.capabilities.map((cap, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 border border-border-subtle bg-bg-primary p-4 text-sm text-fg-primary"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>{t(cap)}</span>
                </div>
              ))}
            </div>

            {seoProfile && seoProfile.techStack.length > 0 && (
              <div className="mt-8 border-t border-border-subtle pt-6">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">
                  {locale === "id" ? "Teknologi yang Digunakan" : "Core Technology Stack"}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {seoProfile.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-border-subtle bg-bg-primary px-3 py-1.5 font-mono text-xs text-fg-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </Reveal>
        </div>

        {/* Use Cases & Deliverables */}
        {seoProfile && (
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <Reveal className="border border-border-subtle bg-bg-primary p-7 sm:p-9">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                {locale === "id" ? "03 // SKENARIO IMPLEMENTASI" : "03 // TYPICAL USE CASES"}
              </h2>
              <ul className="mt-5 space-y-4">
                {seoProfile.useCases.map((uc, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-fg-secondary">
                    <span className="font-mono text-xs text-accent">0{idx + 1}</span>
                    <span>{t(uc)}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.06} className="border border-border-subtle bg-bg-primary p-7 sm:p-9">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                {locale === "id" ? "04 // HASIL YANG ANDA TERIMA" : "04 // KEY DELIVERABLES"}
              </h2>
              <ul className="mt-5 space-y-3.5">
                {seoProfile.deliverables.map((deliv, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-fg-secondary">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{t(deliv)}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        )}

        {/* Related Portfolio Case Studies */}
        {relatedProjects.length > 0 && (
          <div className="mt-16 border-t border-border-subtle pt-14">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                  {locale === "id" ? "STUDI KASUS & PORTOFOLIO NYATA" : "VERIFIED PORTFOLIO & CASE STUDIES"}
                </p>
                <h2 className="font-editorial mt-2 text-2xl font-semibold text-fg-primary sm:text-3xl">
                  {locale === "id" ? "Contoh Sistem yang Telah Kami Bangun" : "Selected Systems We Have Engineered"}
                </h2>
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:underline"
              >
                <span>{locale === "id" ? "Lihat Semua Proyek" : "View All Projects"}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {relatedProjects.slice(0, 3).map((project) => (
                <Link
                  key={project.id}
                  href={`/projects/${project.slug}`}
                  className="group flex flex-col justify-between border border-border-subtle bg-bg-primary transition-colors hover:border-border-strong"
                >
                  <div>
                    {project.thumbnailUrl && (
                      <div className="aspect-[16/10] w-full overflow-hidden border-b border-border-subtle bg-bg-surface">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={project.thumbnailUrl}
                          alt={t(project.title)}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                    )}
                    <div className="p-6">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                        {project.code} · {t(project.industry)}
                      </span>
                      <h3 className="font-editorial mt-2 text-lg font-semibold text-fg-primary group-hover:text-accent">
                        {t(project.title)}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-fg-muted">
                        {t(project.overview)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-border-subtle px-6 py-3.5 font-mono text-[11px] text-fg-secondary">
                    <span>{locale === "id" ? "Baca Studi Kasus" : "Read Case Study"}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-accent" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Service-specific FAQ */}
        {seoProfile && seoProfile.faqs.length > 0 && (
          <div className="mt-16 border-t border-border-subtle pt-14">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                  {locale === "id" ? "PERTANYAAN UMUM" : "SERVICE FAQ"}
                </p>
                <h2 className="font-editorial mt-2 text-2xl font-semibold text-fg-primary">
                  {locale === "id"
                    ? `Tanya Jawab Seputar ${service.title.id}`
                    : `FAQ on ${service.title.en}`}
                </h2>
              </div>
              <div className="divide-y divide-border-subtle border-y border-border-subtle lg:col-span-8">
                {seoProfile.faqs.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={idx}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        className="flex w-full items-start justify-between gap-4 py-5 text-left"
                      >
                        <span className="font-editorial text-base font-semibold text-fg-primary">
                          {t(item.question)}
                        </span>
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border border-border-subtle text-fg-muted">
                          {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                        </span>
                      </button>
                      {isOpen && (
                        <p className="pb-5 text-sm leading-relaxed text-fg-muted">{t(item.answer)}</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Explore Other Services (Strong Internal Linking) */}
        <div className="mt-16 border-t border-border-subtle pt-12">
          <div className="flex items-center justify-between">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
              {locale === "id" ? "LAYANAN VINSLAB LAINNYA" : "OTHER VINSLAB CAPABILITIES"}
            </p>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-fg-secondary hover:text-fg-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{locale === "id" ? "Semua Layanan" : "All Services"}</span>
            </Link>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {otherServices.map((s) => (
              <Link
                key={s.id}
                href={`/services/${s.slug}`}
                className="group flex items-center justify-between gap-3 border border-border-subtle bg-bg-primary px-4 py-3.5 text-xs font-medium text-fg-secondary transition-colors hover:border-[#D7FF64] hover:text-fg-primary"
              >
                <span className="truncate">{t(s.title)}</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-fg-muted group-hover:text-accent" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
