"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageSquare,
  Send,
  Shield,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { SERVICES } from "@/data/services";
import { INDUSTRIES } from "@/data/industries";
import { SITE_CONFIG } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";

interface ContactFormState {
  fullName: string;
  company: string;
  email: string;
  whatsapp: string;
  projectCategory: string;
  industry: string;
  projectDescription: string;
  estimatedBudget: string;
  desiredTimeline: string;
  privacyConsent: boolean;
  // Anti-spam honeypot field (hidden from real users)
  websiteTrap: string;
}

const INITIAL_FORM: ContactFormState = {
  fullName: "",
  company: "",
  email: "",
  whatsapp: "",
  projectCategory: "Custom Software Development",
  industry: "",
  projectDescription: "",
  estimatedBudget: "",
  desiredTimeline: "",
  privacyConsent: false,
  websiteTrap: "",
};

const BUDGET_OPTIONS = [
  { id: "", label: { id: "Opsional — Pilih rentang anggaran", en: "Optional — Select estimated range" } },
  { id: "discovery", label: { id: "Tahap Discovery / Blueprint Awal", en: "Discovery / Initial Technical Blueprint" } },
  { id: "under-150m", label: { id: "< Rp 150 Juta / < $10k", en: "< $10k / < IDR 150M" } },
  { id: "150m-500m", label: { id: "Rp 150 Juta – Rp 500 Juta / $10k – $35k", en: "$10k – $35k / IDR 150M – 500M" } },
  { id: "500m-plus", label: { id: "> Rp 500 Juta / > $35k", en: "> $35k / > IDR 500M" } },
  { id: "undecided", label: { id: "Belum ditentukan (butuh rekomendasi)", en: "To be determined during scoping" } },
];

const TIMELINE_OPTIONS = [
  { id: "", label: { id: "Pilih target waktu", en: "Select desired timeline" } },
  { id: "immediate", label: { id: "Segera (dalam 1 bulan)", en: "Immediate (within 1 month)" } },
  { id: "1-3-months", label: { id: "1 – 3 bulan ke depan", en: "Within 1 – 3 months" } },
  { id: "3-6-months", label: { id: "3 – 6 bulan ke depan", en: "Within 3 – 6 months" } },
  { id: "exploratory", label: { id: "Masih tahap eksplorasi & perencanaan", en: "Exploratory / planning stage" } },
];

export function ContactSection() {
  const { locale, t, inquiryPrefill, setInquiryPrefill } = useApp();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [form, setForm] = useState<ContactFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{
    status: "idle" | "success" | "unconfigured" | "error";
    message?: string;
    missingConfig?: string[];
  }>({ status: "idle" });
  const formLoadedAtRef = useRef<number>(Date.now());

  // Apply prefill from Solution Explorer, Maturity Assessment, or Capability CTA
  useEffect(() => {
    if (!inquiryPrefill) return;
    setForm((prev) => ({
      ...prev,
      projectCategory: inquiryPrefill.category || prev.projectCategory,
      industry: inquiryPrefill.industry || prev.industry,
      projectDescription: inquiryPrefill.description || prev.projectDescription,
    }));
    setSubmitResult({ status: "idle" });
  }, [inquiryPrefill]);

  const updateField = <K extends keyof ContactFormState>(key: K, value: ContactFormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const validateStep1 = () => {
    const nextErrors: Record<string, string> = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName =
        locale === "id" ? "Mohon masukkan nama lengkap Anda." : "Please enter your full name.";
    }
    if (form.company.trim().length < 2) {
      nextErrors.company =
        locale === "id"
          ? "Mohon masukkan nama perusahaan atau organisasi."
          : "Please enter your company or organization name.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email =
        locale === "id"
          ? "Mohon masukkan alamat email yang valid."
          : "Please enter a valid email address.";
    }
    if (form.whatsapp.trim().length < 8) {
      nextErrors.whatsapp =
        locale === "id"
          ? "Mohon masukkan nomor WhatsApp aktif."
          : "Please enter an active WhatsApp number.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const validateStep2 = () => {
    const nextErrors: Record<string, string> = {};
    if (!form.projectCategory) {
      nextErrors.projectCategory =
        locale === "id" ? "Pilih kategori proyek." : "Please select a project category.";
    }
    if (!form.industry) {
      nextErrors.industry =
        locale === "id" ? "Pilih sektor industri." : "Please select your industry.";
    }
    if (form.projectDescription.trim().length < 20) {
      nextErrors.projectDescription =
        locale === "id"
          ? "Mohon jelaskan gambaran kebutuhan proyek minimal 20 karakter."
          : "Please describe your project requirements (at least 20 characters).";
    }
    if (!form.desiredTimeline) {
      nextErrors.desiredTimeline =
        locale === "id" ? "Pilih target waktu proyek." : "Please select your desired timeline.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) setStep(2);
    else if (step === 2 && validateStep2()) setStep(3);
  };

  const buildFallbackMessage = () => {
    return [
      `Halo Tim Vinslab,`,
      ``,
      `Nama: ${form.fullName}`,
      `Perusahaan: ${form.company}`,
      `Email: ${form.email}`,
      `WhatsApp: ${form.whatsapp}`,
      `Kategori Proyek: ${form.projectCategory}`,
      `Industri: ${form.industry}`,
      `Estimasi Anggaran: ${form.estimatedBudget || "-"}`,
      `Target Waktu: ${form.desiredTimeline}`,
      ``,
      `Deskripsi Proyek:`,
      form.projectDescription,
    ].join("\n");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.privacyConsent) {
      setErrors({
        privacyConsent:
          locale === "id"
            ? "Anda perlu menyetujui Kebijakan Privasi sebelum mengirim."
            : "Please consent to the Privacy Policy before submitting.",
      });
      return;
    }

    setSubmitting(true);
    setSubmitResult({ status: "idle" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          locale,
          elapsedMs: Date.now() - formLoadedAtRef.current,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && data.ok) {
        setSubmitResult({
          status: "success",
          message:
            data.message ||
            (locale === "id"
              ? "Permintaan proyek Anda berhasil dikirim ke tim Vinslab Teknologi Indonesia."
              : "Your project inquiry has been delivered to Vinslab Teknologi Indonesia."),
        });
        setInquiryPrefill(null);
      } else if (response.status === 503 && data.code === "DELIVERY_NOT_CONFIGURED") {
        setSubmitResult({
          status: "unconfigured",
          message: data.error,
          missingConfig: data.requiredEnv || [],
        });
      } else {
        setSubmitResult({
          status: "error",
          message:
            data.error ||
            (locale === "id"
              ? "Terjadi kendala saat mengirim formulir. Silakan periksa kembali data Anda."
              : "Unable to submit your inquiry right now. Please review your details and try again."),
        });
      }
    } catch {
      setSubmitResult({
        status: "error",
        message:
          locale === "id"
            ? "Koneksi ke server gagal. Anda dapat mengirim rincian proyek melalui Email atau WhatsApp."
            : "Network error while contacting the server. You can follow up via Email or WhatsApp below.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappDigits = SITE_CONFIG.whatsappNumber.replace(/[^\d]/g, "");
  const whatsappHref = whatsappDigits
    ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(buildFallbackMessage())}`
    : null;
  const mailtoHref = `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(
    `[Project Inquiry] ${form.company || "New Project"} — ${form.projectCategory}`
  )}&body=${encodeURIComponent(buildFallbackMessage())}`;

  return (
    <section
      id="contact"
      className="relative border-b border-border-subtle bg-tech-grid py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left Editorial Column */}
          <Reveal className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-fg-muted">
              {locale === "id" ? "12 // MULAI PROYEK BERSAMA" : "12 // CONTACT & START A PROJECT"}
            </p>
            <h2 className="font-editorial mt-3 text-4xl font-semibold leading-[1.06] text-fg-primary sm:text-5xl">
              Have an Idea?
              <span className="block text-accent">Let’s Engineer It.</span>
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-fg-secondary sm:text-base">
              {locale === "id"
                ? "Ceritakan tantangan operasional, rencana produk digital, atau kebutuhan integrasi sistem Anda. Tim rekayasa Vinslab akan meninjau kebutuhan Anda dan menyiapkan sesi diskusi teknis terarah."
                : "Share your operational challenges, digital product goals, or integration requirements. Vinslab engineers will review your brief and propose a focused technical discovery session."}
            </p>

            {/* Step Progress Summary */}
            <div className="mt-10 space-y-3 border-t border-border-subtle pt-8">
              {[
                { num: 1, title: { id: "Informasi Anda", en: "Your Information" } },
                { num: 2, title: { id: "Informasi Proyek", en: "Project Information" } },
                { num: 3, title: { id: "Konfirmasi & Kirim", en: "Review & Confirmation" } },
              ].map((s) => {
                const isActive = step === s.num;
                const isDone = step > s.num;
                return (
                  <div
                    key={s.num}
                    className={`flex items-center gap-4 border px-4 py-3 transition-colors ${
                      isActive
                        ? "border-[#D7FF64] bg-bg-surface"
                        : "border-border-subtle bg-bg-primary/80"
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center font-mono text-xs font-bold ${
                        isActive
                          ? "badge-lime"
                          : isDone
                          ? "border border-[#D7FF64] text-accent"
                          : "border border-border-strong text-fg-muted"
                      }`}
                    >
                      0{s.num}
                    </span>
                    <span className="text-sm font-medium text-fg-primary">{t(s.title)}</span>
                  </div>
                );
              })}
            </div>

            {/* Direct Channels & Security Notice */}
            <div className="mt-8 space-y-3 border border-border-subtle bg-bg-primary/90 p-5 text-xs text-fg-muted">
              <div className="flex items-center gap-2 text-fg-primary">
                <Shield className="h-4 w-4 text-accent" />
                <span className="font-mono uppercase tracking-wider">
                  {locale === "id" ? "Penanganan Formulir Aman" : "Secure Form Handling"}
                </span>
              </div>
              <p className="leading-relaxed">
                {locale === "id"
                  ? "Formulir ini dilengkapi validasi sisi server, proteksi spam, dan pengiriman melalui API terkonfigurasi—tanpa simulasi status sukses palsu."
                  : "Protected with server-side schema validation, anti-spam controls, and real backend delivery—never simulated success responses."}
              </p>
              <div className="pt-2">
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="inline-flex items-center gap-2 font-mono text-fg-primary hover:text-accent"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>{SITE_CONFIG.contactEmail}</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Multi-Step Form */}
          <div className="border border-border-subtle bg-bg-primary/95 p-6 sm:p-10 lg:col-span-7">
            {inquiryPrefill && (
              <div className="mb-6 flex items-center justify-between gap-3 border border-[#D7FF64]/50 bg-bg-surface/60 px-4 py-3 text-xs text-fg-primary">
                <span>
                  {locale === "id"
                    ? "Ringkasan kebutuhan Anda telah otomatis dimasukkan ke Langkah 2."
                    : "Your configured brief has been pre-populated in Step 2."}
                </span>
                <button
                  type="button"
                  onClick={() => setInquiryPrefill(null)}
                  className="font-mono text-[0.7rem] underline"
                >
                  {locale === "id" ? "Tutup" : "Dismiss"}
                </button>
              </div>
            )}

            {submitResult.status === "success" ? (
              <div className="py-10">
                <CheckCircle2 className="h-12 w-12 text-accent" />
                <h3 className="font-editorial mt-5 text-2xl font-semibold text-fg-primary sm:text-3xl">
                  {locale === "id" ? "Permintaan Proyek Diterima" : "Project Inquiry Delivered"}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-fg-secondary">
                  {submitResult.message}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  {whatsappHref && (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="badge-lime inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold"
                    >
                      <MessageSquare className="h-4 w-4" />
                      <span>
                        {locale === "id" ? "Lanjutkan via WhatsApp" : "Follow Up on WhatsApp"}
                      </span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setForm(INITIAL_FORM);
                      setStep(1);
                      setSubmitResult({ status: "idle" });
                    }}
                    className="border border-border-strong px-5 py-3 text-sm text-fg-primary hover:border-[#D7FF64]"
                  >
                    {locale === "id" ? "Kirim Permintaan Lain" : "Submit Another Inquiry"}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="websiteTrap">Leave this field empty</label>
                  <input
                    id="websiteTrap"
                    name="websiteTrap"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.websiteTrap}
                    onChange={(e) => updateField("websiteTrap", e.target.value)}
                  />
                </div>

                {/* STEP 1: Your Information */}
                {step === 1 && (
                  <div className="space-y-5">
                    <div className="border-b border-border-subtle pb-4">
                      <span className="font-mono text-xs text-accent">STEP 01 / 03</span>
                      <h3 className="font-editorial mt-1 text-2xl font-semibold text-fg-primary">
                        {locale === "id" ? "Informasi Anda" : "Your Information"}
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="fullName" className="block text-xs font-medium text-fg-secondary">
                          {locale === "id" ? "Nama Lengkap *" : "Full Name *"}
                        </label>
                        <input
                          id="fullName"
                          type="text"
                          required
                          value={form.fullName}
                          onChange={(e) => updateField("fullName", e.target.value)}
                          placeholder={locale === "id" ? "Nama lengkap Anda" : "Your full name"}
                          className="mt-2 w-full border border-border-strong bg-bg-surface/40 px-4 py-3 text-sm text-fg-primary placeholder:text-fg-muted focus:border-[#D7FF64] focus:outline-none"
                        />
                        {errors.fullName && (
                          <p className="mt-1.5 text-xs text-red-400">{errors.fullName}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="company" className="block text-xs font-medium text-fg-secondary">
                          {locale === "id" ? "Perusahaan / Organisasi *" : "Company / Organization *"}
                        </label>
                        <input
                          id="company"
                          type="text"
                          required
                          value={form.company}
                          onChange={(e) => updateField("company", e.target.value)}
                          placeholder={locale === "id" ? "Nama perusahaan Anda" : "Your company name"}
                          className="mt-2 w-full border border-border-strong bg-bg-surface/40 px-4 py-3 text-sm text-fg-primary placeholder:text-fg-muted focus:border-[#D7FF64] focus:outline-none"
                        />
                        {errors.company && (
                          <p className="mt-1.5 text-xs text-red-400">{errors.company}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="email" className="block text-xs font-medium text-fg-secondary">
                          {locale === "id" ? "Email Bisnis *" : "Business Email *"}
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => updateField("email", e.target.value)}
                          placeholder="name@company.com"
                          className="mt-2 w-full border border-border-strong bg-bg-surface/40 px-4 py-3 text-sm text-fg-primary placeholder:text-fg-muted focus:border-[#D7FF64] focus:outline-none"
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="whatsapp" className="block text-xs font-medium text-fg-secondary">
                          {locale === "id" ? "Nomor WhatsApp *" : "WhatsApp Number *"}
                        </label>
                        <input
                          id="whatsapp"
                          type="tel"
                          required
                          value={form.whatsapp}
                          onChange={(e) => updateField("whatsapp", e.target.value)}
                          placeholder="+62 812 xxxx xxxx"
                          className="mt-2 w-full border border-border-strong bg-bg-surface/40 px-4 py-3 text-sm text-fg-primary placeholder:text-fg-muted focus:border-[#D7FF64] focus:outline-none"
                        />
                        {errors.whatsapp && (
                          <p className="mt-1.5 text-xs text-red-400">{errors.whatsapp}</p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 2: Project Information */}
                {step === 2 && (
                  <div className="space-y-5">
                    <div className="border-b border-border-subtle pb-4">
                      <span className="font-mono text-xs text-accent">STEP 02 / 03</span>
                      <h3 className="font-editorial mt-1 text-2xl font-semibold text-fg-primary">
                        {locale === "id" ? "Informasi Proyek" : "Project Information"}
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="projectCategory" className="block text-xs font-medium text-fg-secondary">
                          {locale === "id" ? "Kategori Proyek *" : "Project Category *"}
                        </label>
                        <select
                          id="projectCategory"
                          value={form.projectCategory}
                          onChange={(e) => updateField("projectCategory", e.target.value)}
                          className="mt-2 w-full border border-border-strong bg-bg-surface px-4 py-3 text-sm text-fg-primary focus:border-[#D7FF64] focus:outline-none"
                        >
                          {SERVICES.map((s) => (
                            <option key={s.id} value={s.title.en}>
                              {t(s.title)}
                            </option>
                          ))}
                        </select>
                        {errors.projectCategory && (
                          <p className="mt-1.5 text-xs text-red-400">{errors.projectCategory}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="industry" className="block text-xs font-medium text-fg-secondary">
                          {locale === "id" ? "Sektor Industri *" : "Industry *"}
                        </label>
                        <select
                          id="industry"
                          value={form.industry}
                          onChange={(e) => updateField("industry", e.target.value)}
                          className="mt-2 w-full border border-border-strong bg-bg-surface px-4 py-3 text-sm text-fg-primary focus:border-[#D7FF64] focus:outline-none"
                        >
                          <option value="">
                            {locale === "id" ? "Pilih industri" : "Select industry"}
                          </option>
                          {INDUSTRIES.map((ind) => (
                            <option key={ind.id} value={t(ind.name)}>
                              {t(ind.name)}
                            </option>
                          ))}
                          <option value={locale === "id" ? "Lainnya" : "Other"}>
                            {locale === "id" ? "Lainnya" : "Other"}
                          </option>
                        </select>
                        {errors.industry && (
                          <p className="mt-1.5 text-xs text-red-400">{errors.industry}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="projectDescription" className="block text-xs font-medium text-fg-secondary">
                        {locale === "id" ? "Deskripsi Kebutuhan Proyek *" : "Project Description *"}
                      </label>
                      <textarea
                        id="projectDescription"
                        rows={5}
                        required
                        value={form.projectDescription}
                        onChange={(e) => updateField("projectDescription", e.target.value)}
                        placeholder={
                          locale === "id"
                            ? "Ceritakan tantangan bisnis, sistem eksisting, atau target solusi yang ingin dibangun..."
                            : "Describe your business goals, existing systems, key challenges, or target platform..."
                        }
                        className="mt-2 w-full border border-border-strong bg-bg-surface/40 px-4 py-3 text-sm text-fg-primary placeholder:text-fg-muted focus:border-[#D7FF64] focus:outline-none"
                      />
                      {errors.projectDescription && (
                        <p className="mt-1.5 text-xs text-red-400">{errors.projectDescription}</p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="estimatedBudget" className="block text-xs font-medium text-fg-secondary">
                          {locale === "id" ? "Estimasi Anggaran (Opsional)" : "Estimated Budget (Optional)"}
                        </label>
                        <select
                          id="estimatedBudget"
                          value={form.estimatedBudget}
                          onChange={(e) => updateField("estimatedBudget", e.target.value)}
                          className="mt-2 w-full border border-border-strong bg-bg-surface px-4 py-3 text-sm text-fg-primary focus:border-[#D7FF64] focus:outline-none"
                        >
                          {BUDGET_OPTIONS.map((b) => (
                            <option key={b.id} value={b.id ? t(b.label) : ""}>
                              {t(b.label)}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor="desiredTimeline" className="block text-xs font-medium text-fg-secondary">
                          {locale === "id" ? "Target Waktu *" : "Desired Timeline *"}
                        </label>
                        <select
                          id="desiredTimeline"
                          value={form.desiredTimeline}
                          onChange={(e) => updateField("desiredTimeline", e.target.value)}
                          className="mt-2 w-full border border-border-strong bg-bg-surface px-4 py-3 text-sm text-fg-primary focus:border-[#D7FF64] focus:outline-none"
                        >
                          {TIMELINE_OPTIONS.map((opt) => (
                            <option key={opt.id} value={opt.id ? t(opt.label) : ""}>
                              {t(opt.label)}
                            </option>
                          ))}
                        </select>
                        {errors.desiredTimeline && (
                          <p className="mt-1.5 text-xs text-red-400">{errors.desiredTimeline}</p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 3: Review & Confirmation */}
                {step === 3 && (
                  <div className="space-y-6">
                    <div className="border-b border-border-subtle pb-4">
                      <span className="font-mono text-xs text-accent">STEP 03 / 03</span>
                      <h3 className="font-editorial mt-1 text-2xl font-semibold text-fg-primary">
                        {locale === "id" ? "Tinjau & Konfirmasi" : "Review & Confirmation"}
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 gap-4 border border-border-subtle bg-bg-surface/40 p-5 text-sm sm:grid-cols-2">
                      <div>
                        <span className="block font-mono text-[0.66rem] uppercase text-fg-muted">
                          {locale === "id" ? "Kontak" : "Contact"}
                        </span>
                        <div className="mt-1 font-medium text-fg-primary">{form.fullName}</div>
                        <div className="text-xs text-fg-secondary">{form.company}</div>
                        <div className="mt-1 text-xs text-fg-muted">
                          {form.email} · {form.whatsapp}
                        </div>
                      </div>
                      <div>
                        <span className="block font-mono text-[0.66rem] uppercase text-fg-muted">
                          {locale === "id" ? "Proyek" : "Project"}
                        </span>
                        <div className="mt-1 font-medium text-fg-primary">
                          {form.projectCategory}
                        </div>
                        <div className="text-xs text-fg-secondary">{form.industry}</div>
                        <div className="mt-1 text-xs text-fg-muted">
                          {form.desiredTimeline}
                          {form.estimatedBudget ? ` · ${form.estimatedBudget}` : ""}
                        </div>
                      </div>
                      <div className="border-t border-border-subtle pt-3 sm:col-span-2">
                        <span className="block font-mono text-[0.66rem] uppercase text-fg-muted">
                          {locale === "id" ? "Ringkasan Kebutuhan" : "Project Description"}
                        </span>
                        <p className="mt-1.5 whitespace-pre-line text-xs leading-relaxed text-fg-secondary">
                          {form.projectDescription}
                        </p>
                      </div>
                    </div>

                    <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-fg-secondary">
                      <input
                        type="checkbox"
                        checked={form.privacyConsent}
                        onChange={(e) => updateField("privacyConsent", e.target.checked)}
                        className="mt-0.5 h-4 w-4 accent-[#D7FF64]"
                      />
                      <span>
                        {locale === "id" ? (
                          <>
                            Saya menyetujui{" "}
                            <Link href="/privacy" className="text-fg-primary underline decoration-[#D7FF64]">
                              Kebijakan Privasi
                            </Link>{" "}
                            dan mengizinkan Vinslab Teknologi Indonesia menghubungi saya terkait permintaan proyek ini.
                          </>
                        ) : (
                          <>
                            I agree to the{" "}
                            <Link href="/privacy" className="text-fg-primary underline decoration-[#D7FF64]">
                              Privacy Policy
                            </Link>{" "}
                            and consent to Vinslab Teknologi Indonesia contacting me regarding this inquiry.
                          </>
                        )}
                      </span>
                    </label>
                    {errors.privacyConsent && (
                      <p className="text-xs text-red-400">{errors.privacyConsent}</p>
                    )}

                    {/* Transparent Delivery Error / Configuration Notice */}
                    {submitResult.status === "unconfigured" && (
                      <div
                        role="alert"
                        className="border border-amber-400/50 bg-amber-500/10 p-4 text-xs leading-relaxed text-fg-primary"
                      >
                        <div className="flex items-center gap-2 font-semibold text-amber-300">
                          <AlertTriangle className="h-4 w-4 shrink-0" />
                          <span>
                            {locale === "id"
                              ? "Backend Pengiriman Email/Webhook Belum Dikonfigurasi"
                              : "Backend Delivery Not Yet Configured"}
                          </span>
                        </div>
                        <p className="mt-2 text-fg-secondary">
                          {locale === "id"
                            ? "Formulir Anda telah lolos validasi sisi server, namun saluran pengiriman produksi (RESEND_API_KEY + CONTACT_TO_EMAIL atau CONTACT_WEBHOOK_URL) belum diisi di environment server. Kami tidak memalsukan status pengiriman sukses."
                            : "Your submission passed server-side validation, but no production delivery channel (RESEND_API_KEY + CONTACT_TO_EMAIL or CONTACT_WEBHOOK_URL) is configured in server environment variables. We never simulate fake delivery."}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-3">
                          <a
                            href={mailtoHref}
                            className="badge-lime inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold"
                          >
                            <Mail className="h-3.5 w-3.5" />
                            <span>
                              {locale === "id" ? "Kirim via Aplikasi Email" : "Send via Email Client"}
                            </span>
                          </a>
                          {whatsappHref && (
                            <a
                              href={whatsappHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 border border-border-strong bg-bg-primary px-4 py-2 text-xs font-medium text-fg-primary"
                            >
                              <MessageSquare className="h-3.5 w-3.5" />
                              <span>WhatsApp</span>
                            </a>
                          )}
                        </div>
                      </div>
                    )}

                    {submitResult.status === "error" && (
                      <div
                        role="alert"
                        className="border border-red-400/50 bg-red-500/10 p-4 text-xs text-red-200"
                      >
                        {submitResult.message}
                      </div>
                    )}
                  </div>
                )}

                {/* Form Action Bar */}
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-6">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={() => setStep((s) => (s === 3 ? 2 : 1))}
                      className="inline-flex items-center gap-2 border border-border-subtle px-4 py-3 text-sm text-fg-secondary transition-colors hover:border-border-strong hover:text-fg-primary"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>{locale === "id" ? "Kembali" : "Back"}</span>
                    </button>
                  ) : (
                    <span className="font-mono text-xs text-fg-muted">* Required fields</span>
                  )}

                  {step < 3 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="badge-lime inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold transition-opacity hover:opacity-90"
                    >
                      <span>{locale === "id" ? "Lanjutkan" : "Continue"}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={submitting}
                      className="badge-lime inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold transition-opacity hover:opacity-90 disabled:opacity-50"
                    >
                      <Send className="h-4 w-4" />
                      <span>
                        {submitting
                          ? locale === "id"
                            ? "Mengirim..."
                            : "Submitting..."
                          : locale === "id"
                          ? "Kirim Permintaan Proyek"
                          : "Submit Project Inquiry"}
                      </span>
                    </button>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Office Location & Interactive Google Maps */}
        <Reveal delay={0.1} className="mt-12 border border-border-subtle bg-bg-primary/95">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="flex flex-col justify-between border-b border-border-subtle p-6 sm:p-8 lg:col-span-4 lg:border-r lg:border-b-0">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-accent">
                  <MapPin className="h-4 w-4" />
                  <span>{locale === "id" ? "LOKASI KANTOR" : "OFFICE LOCATION"}</span>
                </div>
                <h3 className="font-editorial mt-3 text-xl font-semibold text-fg-primary">
                  Vinslab Teknologi Indonesia
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-fg-secondary">
                  {t(SITE_CONFIG.placeholders.officeAddress)}
                </p>
                <p className="mt-2 font-mono text-xs text-fg-muted">
                  {t(SITE_CONFIG.placeholders.businessHours)}
                </p>
                <p className="mt-3 font-mono text-[0.68rem] text-fg-muted">
                  -7.287170, 112.697300
                </p>
              </div>

              <div className="mt-6 border-t border-border-subtle pt-4">
                <a
                  href={SITE_CONFIG.placeholders.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="badge-lime inline-flex w-full items-center justify-center gap-2 px-5 py-3 text-xs font-semibold transition-opacity hover:opacity-90"
                >
                  <span>
                    {locale === "id" ? "Buka di Google Maps" : "Open in Google Maps"}
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="h-[300px] w-full bg-bg-surface/40 lg:col-span-8 lg:h-[340px]">
              <iframe
                title="Lokasi Kantor Vinslab Teknologi Indonesia — Surabaya"
                src={SITE_CONFIG.placeholders.mapsEmbedUrl}
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0 grayscale-[20%] contrast-[1.05]"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
