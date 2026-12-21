"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Clock } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { FOOTER_COPY, NAV_ITEMS, SITE_CONFIG } from "@/data/site";
import { SERVICES } from "@/data/services";
import { VinslabLogo } from "@/components/ui/VinslabLogo";

export function Footer() {
  const { locale, t } = useApp();
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border-subtle bg-bg-primary pt-20 pb-10">
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        {/* Oversized Editorial Closing Statement */}
        <div className="grid grid-cols-1 gap-10 border-b border-border-subtle pb-16 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-fg-muted">
              VINSLAB TEKNOLOGI INDONESIA // vinslab.my.id
            </p>
            <h2 className="font-editorial mt-4 text-3xl font-semibold leading-[1.12] text-fg-primary sm:text-5xl">
              {t(FOOTER_COPY.closingStatement)}
            </h2>
          </div>
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <Link
              href="/#contact"
              className="badge-lime inline-flex items-center gap-3 px-6 py-4 text-sm font-semibold transition-opacity hover:opacity-90"
            >
              <span>{locale === "id" ? "Diskusikan Proyek Anda" : "Start a Technical Conversation"}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Multi-column navigation & editable corporate info */}
        <div className="grid grid-cols-1 gap-12 border-b border-border-subtle py-14 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <VinslabLogo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-fg-muted">
              {t(FOOTER_COPY.companyBlurb)}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {SITE_CONFIG.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={social.editableNote}
                  className="inline-flex items-center gap-1.5 border border-border-subtle px-3 py-1.5 font-mono text-xs text-fg-secondary transition-colors hover:border-border-strong hover:text-fg-primary"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
              {locale === "id" ? "Navigasi" : "Navigation"}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="text-fg-secondary transition-colors hover:text-fg-primary"
                  >
                    {t(item.label)}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/#assessment"
                  className="text-fg-secondary transition-colors hover:text-fg-primary"
                >
                  {locale === "id" ? "Asesmen Digital" : "Maturity Assessment"}
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
              {locale === "id" ? "Kapabilitas" : "Capabilities"}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-fg-secondary transition-colors hover:text-fg-primary"
                  >
                    {t(service.title)}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1 font-mono text-xs text-accent hover:underline"
                >
                  <span>{locale === "id" ? "Semua Layanan" : "All Services"}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-fg-muted">
              {locale === "id" ? "Informasi Kontak" : "Contact Information"}
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-fg-secondary">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-fg-muted" />
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="hover:text-fg-primary"
                >
                  {SITE_CONFIG.contactEmail}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-xs leading-relaxed text-fg-muted">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{t(SITE_CONFIG.placeholders.officeAddress)}</span>
              </li>
              <li className="flex items-start gap-2.5 text-xs leading-relaxed text-fg-muted">
                <Clock className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{t(SITE_CONFIG.placeholders.businessHours)}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Oversized Editorial Wordmark */}
        <div className="overflow-hidden border-b border-border-subtle py-8" aria-hidden="true">
          <div className="font-editorial select-none text-[clamp(3.6rem,14.5vw,13.5rem)] font-bold leading-[0.86] tracking-[-0.045em] text-fg-primary/[0.06]">
            vinslab.my.id
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-8 flex flex-col gap-4 text-xs text-fg-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE_CONFIG.companyName}. {t(FOOTER_COPY.copyright)}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy" className="transition-colors hover:text-fg-primary">
              {locale === "id" ? "Kebijakan Privasi" : "Privacy Policy"}
            </Link>
            <Link href="/terms" className="transition-colors hover:text-fg-primary">
              {locale === "id" ? "Syarat & Ketentuan" : "Terms & Conditions"}
            </Link>
            <span className="font-mono text-[0.7rem]">ID / EN</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
