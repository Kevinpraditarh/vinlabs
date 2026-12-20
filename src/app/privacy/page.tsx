import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Vinslab Teknologi Indonesia (vinslab.my.id).",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPolicyPage() {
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
            LEGAL // PRIVACY POLICY — KEBIJAKAN PRIVASI
          </p>
          <h1 className="font-editorial mt-3 text-4xl font-semibold text-fg-primary">
            Privacy Policy / Kebijakan Privasi
          </h1>
          <p className="mt-3 text-sm text-fg-muted">
            {SITE_CONFIG.companyName} ({SITE_CONFIG.domain})
          </p>
        </header>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-fg-secondary">
          <section>
            <h2 className="font-editorial text-xl font-semibold text-fg-primary">
              1. Data We Collect / Informasi yang Kami Kumpulkan
            </h2>
            <p className="mt-2">
              When you submit a project inquiry via {SITE_CONFIG.domain}, we collect only the
              information you voluntarily provide: your name, company/organization name, email
              address, WhatsApp number, and project details. Interactive tools such as the Solution
              Explorer and Digital Maturity Assessment run locally in your browser and do not send
              your inputs to our servers unless you explicitly submit them through the contact form.
            </p>
            <p className="mt-2 text-fg-muted">
              Saat Anda mengirim permintaan proyek melalui {SITE_CONFIG.domain}, kami hanya
              mengumpulkan informasi yang Anda berikan secara sukarela (nama, perusahaan, email,
              nomor WhatsApp, dan deskripsi kebutuhan). Alat interaktif Solution Explorer dan
              Asesmen Kematangan Digital berjalan lokal di browser Anda hingga Anda memilih untuk
              mengirimkan ringkasannya melalui formulir kontak.
            </p>
          </section>

          <section>
            <h2 className="font-editorial text-xl font-semibold text-fg-primary">
              2. How We Use Information / Penggunaan Informasi
            </h2>
            <p className="mt-2">
              We use submitted contact information strictly to respond to your project inquiry,
              prepare technical scoping discussions, and communicate regarding requested services.
              We do not sell or rent personal contact details to third parties.
            </p>
          </section>

          <section>
            <h2 className="font-editorial text-xl font-semibold text-fg-primary">
              3. Data Protection & Contact / Perlindungan Data & Kontak
            </h2>
            <p className="mt-2">
              To request access, correction, or deletion of inquiry records held by{" "}
              {SITE_CONFIG.companyName}, please contact us at{" "}
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="text-fg-primary underline decoration-[#D7FF64]"
              >
                {SITE_CONFIG.contactEmail}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
