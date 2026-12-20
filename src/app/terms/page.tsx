import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms & Conditions for Vinlabs Teknologi Indonesia (vinslab.my.id).",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-bg-primary pt-32 pb-24">
      <div className="mx-auto max-w-[860px] px-5 sm:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-fg-muted hover:text-fg-primary"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to vinslab.my.id</span>
        </Link>

        <header className="mt-8 border-b border-border-subtle pb-8">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
            LEGAL // TERMS & CONDITIONS — SYARAT & KETENTUAN
          </p>
          <h1 className="font-editorial mt-3 text-4xl font-semibold text-fg-primary">
            Terms & Conditions / Syarat & Ketentuan
          </h1>
          <p className="mt-3 text-sm text-fg-muted">
            {SITE_CONFIG.companyName} ({SITE_CONFIG.domain})
          </p>
        </header>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-fg-secondary">
          <section>
            <h2 className="font-editorial text-xl font-semibold text-fg-primary">
              1. Informational Purpose / Tujuan Informasi
            </h2>
            <p className="mt-2">
              Content published on {SITE_CONFIG.domain}, including capability descriptions,
              reference architectures, Solution Explorer recommendations, and Digital Maturity
              Assessment summaries, is provided for general informational and initial scoping
              purposes. Formal project scope, pricing, timelines, and service-level terms are
              governed exclusively by signed bilateral agreements.
            </p>
          </section>

          <section>
            <h2 className="font-editorial text-xl font-semibold text-fg-primary">
              2. Indicative Tools / Sifat Indikatif Alat Interaktif
            </h2>
            <p className="mt-2">
              The Digital Maturity Assessment and Solution Explorer provide indicative, rule-based
              guidance and do not constitute an official audit, regulatory compliance certification,
              or binding engineering specification.
            </p>
          </section>

          <section>
            <h2 className="font-editorial text-xl font-semibold text-fg-primary">
              3. Intellectual Property / Kekayaan Intelektual
            </h2>
            <p className="mt-2">
              All branding, original copy, interface designs, and custom visuals on{" "}
              {SITE_CONFIG.domain} are the property of {SITE_CONFIG.companyName} unless otherwise
              noted.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
