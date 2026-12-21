"use client";

import React from "react";
import { ArrowUpRight, Globe2, MapPin } from "lucide-react";
import { useApp } from "@/context/AppContext";
import type { PublicClientItem } from "@/lib/cms";
import { Reveal } from "@/components/ui/Reveal";

interface ClientMeta {
  segmentId: string;
  segmentEn: string;
  scopeId: string;
  scopeEn: string;
  tierId: string;
  tierEn: string;
}

const CLIENT_META_BY_NAME: Record<string, ClientMeta> = {
  "midtown hotels indonesia": {
    segmentId: "Hospitality & Perhotelan",
    segmentEn: "Hospitality & Hotels",
    scopeId: "Head Office Surabaya · Jaringan bisnis di seluruh Indonesia",
    scopeEn: "Surabaya HQ · Nationwide hospitality network across Indonesia",
    tierId: "Enterprise Client",
    tierEn: "Enterprise Client",
  },
  "bgtech indonesia": {
    segmentId: "Security System & Enterprise",
    segmentEn: "Security Systems & Enterprise",
    scopeId: "Kantor Pusat Magelang · Cabang Jakarta Barat · Cakupan Nasional",
    scopeEn: "Magelang HQ · West Jakarta Branch · Nationwide coverage",
    tierId: "Enterprise Client",
    tierEn: "Enterprise Client",
  },
  "rs mata undaan": {
    segmentId: "Kesehatan & Rumah Sakit",
    segmentEn: "Healthcare & Hospital",
    scopeId: "Surabaya · Rujukan layanan pasien dari seluruh Indonesia",
    scopeEn: "Surabaya · Specialist referral hospital serving patients nationwide",
    tierId: "Enterprise Client",
    tierEn: "Enterprise Client",
  },
  "mulia perkakas": {
    segmentId: "Distributor Mesin Industri",
    segmentEn: "Industrial Machinery Distribution",
    scopeId: "Distributor mesin industri · Pengiriman ke seluruh Indonesia",
    scopeEn: "Industrial machinery distributor · Nationwide Indonesia shipping",
    tierId: "Growing Enterprise / UMKM Besar",
    tierEn: "Large SME / National Distributor",
  },
};

function getClientMeta(companyName: string): ClientMeta {
  const key = companyName.trim().toLowerCase();
  if (CLIENT_META_BY_NAME[key]) {
    return CLIENT_META_BY_NAME[key];
  }
  return {
    segmentId: "Mitra & Klien",
    segmentEn: "Client & Partner",
    scopeId: "Kolaborasi solusi digital & rekayasa sistem",
    scopeEn: "Digital solution & software engineering collaboration",
    tierId: "Verified Client",
    tierEn: "Verified Client",
  };
}

export function ClientsShowcaseSection({
  clients = [],
}: {
  clients?: PublicClientItem[];
}) {
  const { locale } = useApp();

  if (clients.length === 0) return null;

  return (
    <section
      id="clients"
      aria-label={locale === "id" ? "Klien Kami" : "Our Clients"}
      className="relative border-b border-border-subtle bg-bg-surface/25 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        {/* Header Row */}
        <div className="flex flex-col gap-5 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-fg-muted">
              <span className="h-1.5 w-1.5 bg-accent" />
              <span>
                {locale === "id"
                  ? "KLIEN & ORGANISASI YANG KAMI DUKUNG"
                  : "TRUSTED BY ORGANIZATIONS ACROSS INDONESIA"}
              </span>
            </div>
            <h2 className="font-editorial mt-2.5 text-2xl font-semibold leading-tight text-fg-primary sm:text-3xl">
              {locale === "id"
                ? "Dipercaya perusahaan skala nasional hingga distributor industri."
                : "Trusted by nationwide enterprises and industrial leaders."}
            </h2>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="inline-flex items-center gap-2 border border-border-subtle bg-bg-primary px-3.5 py-2 font-mono text-[11px] text-fg-muted">
              <Globe2 className="h-3.5 w-3.5 text-accent" />
              <span>
                {locale === "id"
                  ? "Jangkauan implementasi seluruh Indonesia"
                  : "Nationwide implementation across Indonesia"}
              </span>
            </div>
          </Reveal>
        </div>

        {/* Client Cards Grid */}
        <div className="grid grid-cols-1 gap-px border border-border-subtle bg-border-subtle sm:grid-cols-2 lg:grid-cols-4">
          {clients.map((client, idx) => {
            const meta = getClientMeta(client.companyName);
            const hasLink = Boolean(client.websiteUrl && /^https?:\/\//i.test(client.websiteUrl));

            const inner = (
              <div className="group flex h-full flex-col justify-between bg-bg-primary p-6 transition-colors hover:bg-bg-surface/60">
                <div>
                  {/* Top tier label + external arrow */}
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                      {locale === "id" ? meta.tierId : meta.tierEn}
                    </span>
                    {hasLink && (
                      <ArrowUpRight className="h-3.5 w-3.5 text-fg-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg-primary" />
                    )}
                  </div>

                  {/* Uniform crisp white logo plaque (clean on both Dark & Light mode) */}
                  <div className="flex h-28 w-full items-center justify-center border border-border-subtle bg-white p-4 transition-transform duration-300 group-hover:border-border-strong">
                    {client.logoUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={client.logoUrl}
                        alt={client.companyName}
                        loading="lazy"
                        className="max-h-20 max-w-[85%] object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <span className="font-editorial text-base font-bold text-[#101216]">
                        {client.companyName}
                      </span>
                    )}
                  </div>

                  {/* Company name & industry */}
                  <h3 className="font-editorial mt-5 text-base font-semibold text-fg-primary">
                    {client.companyName}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.1em] text-fg-muted">
                    {locale === "id" ? meta.segmentId : meta.segmentEn}
                  </p>
                </div>

                {/* Reach / Location Footer */}
                <div className="mt-4 flex items-start gap-2 border-t border-border-subtle pt-3.5 text-xs leading-relaxed text-fg-muted">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                  <span>{locale === "id" ? meta.scopeId : meta.scopeEn}</span>
                </div>
              </div>
            );

            return (
              <Reveal key={client.id} delay={idx * 0.05} className="h-full">
                {hasLink ? (
                  <a
                    href={client.websiteUrl!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D7FF64]"
                  >
                    {inner}
                  </a>
                ) : (
                  inner
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
