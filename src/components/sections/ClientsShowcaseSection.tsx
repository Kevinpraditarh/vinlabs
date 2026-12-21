"use client";

import React from "react";
import { ArrowUpRight, Globe2 } from "lucide-react";
import { useApp } from "@/context/AppContext";
import type { PublicClientItem } from "@/lib/cms";
import { Reveal } from "@/components/ui/Reveal";

interface ClientMeta {
  segmentId: string;
  segmentEn: string;
  tierId: string;
  tierEn: string;
  logoScaleClass?: string;
}

const CLIENT_META_BY_NAME: Record<string, ClientMeta> = {
  "midtown hotels indonesia": {
    segmentId: "Hospitality & Perhotelan",
    segmentEn: "Hospitality & Hotels",
    tierId: "Enterprise",
    tierEn: "Enterprise",
    logoScaleClass: "scale-[1.45]",
  },
  "bgtech indonesia": {
    segmentId: "Security System & Enterprise",
    segmentEn: "Security Systems & Enterprise",
    tierId: "Enterprise",
    tierEn: "Enterprise",
    logoScaleClass: "scale-[1.12]",
  },
  "rs mata undaan": {
    segmentId: "Kesehatan & Rumah Sakit",
    segmentEn: "Healthcare & Hospital",
    tierId: "Enterprise",
    tierEn: "Enterprise",
    logoScaleClass: "scale-[1.35]",
  },
  "mulia perkakas": {
    segmentId: "Distributor Mesin Industri",
    segmentEn: "Industrial Machinery",
    tierId: "Industrial",
    tierEn: "Industrial",
    logoScaleClass: "scale-[1.12]",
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
                  ? "Implementasi di seluruh Indonesia"
                  : "Nationwide implementation"}
              </span>
            </div>
          </Reveal>
        </div>

        {/* Clean Minimalist Client Cards Grid */}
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

                  {/* Uniform crisp white logo plaque with balanced scale */}
                  <div className="flex h-32 w-full items-center justify-center overflow-hidden border border-border-subtle bg-white p-3 transition-colors duration-300 group-hover:border-border-strong">
                    {client.logoUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={client.logoUrl}
                        alt={client.companyName}
                        loading="lazy"
                        className={`max-h-24 max-w-[90%] object-contain transition-transform duration-300 ${meta.logoScaleClass || ""}`}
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
