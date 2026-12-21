"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, KeyRound, Save, Sparkles } from "lucide-react";
import { AdminToast } from "@/components/admin/AdminFeedback";

interface SiteSettingForm {
  companyName: string;
  brandName: string;
  tagline: string;
  descriptionId: string;
  descriptionEn: string;
  logoUrl: string;
  faviconUrl: string;
  contactEmail: string;
  whatsappNumber: string;
  officeAddressId: string;
  officeAddressEn: string;
  businessHoursId: string;
  businessHoursEn: string;
  linkedinUrl: string;
  githubUrl: string;
  instagramUrl: string;
  seoTitleDefault: string;
  seoDescriptionDefault: string;
  ogImageUrl: string;
  promoEnabled: boolean;
  promoBadgeId: string;
  promoBadgeEn: string;
  promoTitleId: string;
  promoTitleEn: string;
  promoDescriptionId: string;
  promoDescriptionEn: string;
  promoCtaLabelId: string;
  promoCtaLabelEn: string;
  promoCtaUrl: string;
  promoImageUrl: string;
  promoDelaySeconds: number;
}

export default function AdminSettingsPage() {
  const router = useRouter();
  const [form, setForm] = useState<SiteSettingForm | null>(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);

  const [accountForm, setAccountForm] = useState({
    name: "",
    email: "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [savingAccount, setSavingAccount] = useState(false);

  useEffect(() => {
    fetch("/api/admin/auth/me")
      .then((r) => r.json())
      .then((res) => {
        if (res.ok && res.user) {
          setAccountForm((prev) => ({
            ...prev,
            name: res.user.name || "",
            email: res.user.email || "",
          }));
        }
      });

    fetch("/api/admin/settings")
      .then((r) => r.json())
      .then((res) => {
        if (res.ok && res.setting) {
          setForm({
            companyName: res.setting.companyName || "",
            brandName: res.setting.brandName || "",
            tagline: res.setting.tagline || "",
            descriptionId: res.setting.descriptionId || "",
            descriptionEn: res.setting.descriptionEn || "",
            logoUrl: res.setting.logoUrl || "",
            faviconUrl: res.setting.faviconUrl || "",
            contactEmail: res.setting.contactEmail || "",
            whatsappNumber: res.setting.whatsappNumber || "",
            officeAddressId: res.setting.officeAddressId || "",
            officeAddressEn: res.setting.officeAddressEn || "",
            businessHoursId: res.setting.businessHoursId || "",
            businessHoursEn: res.setting.businessHoursEn || "",
            linkedinUrl: res.setting.linkedinUrl || "",
            githubUrl: res.setting.githubUrl || "",
            instagramUrl: res.setting.instagramUrl || "",
            seoTitleDefault: res.setting.seoTitleDefault || "",
            seoDescriptionDefault: res.setting.seoDescriptionDefault || "",
            ogImageUrl: res.setting.ogImageUrl || "",
            promoEnabled: Boolean(res.setting.promoEnabled),
            promoBadgeId: res.setting.promoBadgeId || "",
            promoBadgeEn: res.setting.promoBadgeEn || "",
            promoTitleId: res.setting.promoTitleId || "",
            promoTitleEn: res.setting.promoTitleEn || "",
            promoDescriptionId: res.setting.promoDescriptionId || "",
            promoDescriptionEn: res.setting.promoDescriptionEn || "",
            promoCtaLabelId: res.setting.promoCtaLabelId || "",
            promoCtaLabelEn: res.setting.promoCtaLabelEn || "",
            promoCtaUrl: res.setting.promoCtaUrl || "/estimator",
            promoImageUrl: res.setting.promoImageUrl || "",
            promoDelaySeconds: Number(res.setting.promoDelaySeconds) || 7,
          });
        }
      });
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;
    setSaving(true);
    const res = await fetch("/api/admin/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        logoUrl: form.logoUrl.trim() || null,
        faviconUrl: form.faviconUrl.trim() || null,
        ogImageUrl: form.ogImageUrl.trim() || null,
        promoImageUrl: form.promoImageUrl.trim() || null,
        promoDelaySeconds: Math.max(3, Math.min(60, Number(form.promoDelaySeconds) || 7)),
      }),
    });
    const data = await res.json().catch(() => ({}));
    setSaving(false);
    if (!res.ok || !data.ok) {
      setToast({ msg: data.error || "Failed to save settings.", type: "error" });
      return;
    }
    setToast({ msg: "Website settings saved & published.", type: "success" });
  };

  const handleAccountSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingAccount(true);
    const res = await fetch("/api/admin/auth/account", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(accountForm),
    });
    const data = await res.json().catch(() => ({}));
    setSavingAccount(false);

    if (!res.ok || !data.ok) {
      setToast({ msg: data.error || "Failed to update administrator account.", type: "error" });
      return;
    }

    setAccountForm((prev) => ({
      ...prev,
      name: data.user?.name || prev.name,
      email: data.user?.email || prev.email,
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    }));
    setToast({ msg: data.message || "Administrator credentials updated.", type: "success" });
    router.refresh();
  };

  if (!form) {
    return <div className="py-12 text-sm text-[#8C9BAA]">Loading website settings...</div>;
  }

  return (
    <div className="max-w-4xl space-y-10">
    <form onSubmit={handleSave} className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <h1 className="font-editorial text-2xl font-semibold text-[#F2F3EE]">Website Settings</h1>
          <p className="text-xs text-[#8C9BAA]">Changes saved here immediately synchronize with the public vinslab.my.id website.</p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 bg-[#D7FF64] px-5 py-2.5 text-xs font-semibold text-[#101216] disabled:opacity-50"
        >
          <Save className="h-4 w-4" />
          <span>{saving ? "Saving..." : "Save Settings"}</span>
        </button>
      </div>

      {/* Brand Identity */}
      <section className="space-y-4 border border-white/10 bg-[#14181E] p-6 text-sm">
        <h2 className="font-mono text-xs uppercase tracking-wider text-[#D7FF64]">01 // Brand Identity</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs text-[#8C9BAA]">Company Name</label>
            <input value={form.companyName} onChange={(e) => setForm({ ...form, companyName: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
          </div>
          <div>
            <label className="block text-xs text-[#8C9BAA]">Tagline</label>
            <input value={form.tagline} onChange={(e) => setForm({ ...form, tagline: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
          </div>
          <div>
            <label className="block text-xs text-[#8C9BAA]">Company Description (ID)</label>
            <textarea rows={3} value={form.descriptionId} onChange={(e) => setForm({ ...form, descriptionId: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
          </div>
          <div>
            <label className="block text-xs text-[#8C9BAA]">Company Description (EN)</label>
            <textarea rows={3} value={form.descriptionEn} onChange={(e) => setForm({ ...form, descriptionEn: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
          </div>
          <div>
            <label className="block text-xs text-[#8C9BAA]">Company Logo URL</label>
            <input value={form.logoUrl} onChange={(e) => setForm({ ...form, logoUrl: e.target.value })} placeholder="/uploads/logo.png" className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
          </div>
          <div>
            <label className="block text-xs text-[#8C9BAA]">Favicon URL</label>
            <input value={form.faviconUrl} onChange={(e) => setForm({ ...form, faviconUrl: e.target.value })} placeholder="/uploads/favicon.png" className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
          </div>
        </div>
      </section>

      {/* Contact & Social */}
      <section className="space-y-4 border border-white/10 bg-[#14181E] p-6 text-sm">
        <h2 className="font-mono text-xs uppercase tracking-wider text-[#D7FF64]">02 // Contact &amp; Social Media</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs text-[#8C9BAA]">Contact Email</label>
            <input type="email" value={form.contactEmail} onChange={(e) => setForm({ ...form, contactEmail: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
          </div>
          <div>
            <label className="block text-xs text-[#8C9BAA]">WhatsApp Number (digits only, e.g. 62812...)</label>
            <input value={form.whatsappNumber} onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
          </div>
          <div>
            <label className="block text-xs text-[#8C9BAA]">Office Address (ID)</label>
            <input value={form.officeAddressId} onChange={(e) => setForm({ ...form, officeAddressId: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
          </div>
          <div>
            <label className="block text-xs text-[#8C9BAA]">Office Address (EN)</label>
            <input value={form.officeAddressEn} onChange={(e) => setForm({ ...form, officeAddressEn: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
          </div>
          <div>
            <label className="block text-xs text-[#8C9BAA]">Business Hours (ID)</label>
            <input value={form.businessHoursId} onChange={(e) => setForm({ ...form, businessHoursId: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
          </div>
          <div>
            <label className="block text-xs text-[#8C9BAA]">Business Hours (EN)</label>
            <input value={form.businessHoursEn} onChange={(e) => setForm({ ...form, businessHoursEn: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
          </div>
          <div>
            <label className="block text-xs text-[#8C9BAA]">LinkedIn URL</label>
            <input value={form.linkedinUrl} onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
          </div>
          <div>
            <label className="block text-xs text-[#8C9BAA]">GitHub URL</label>
            <input value={form.githubUrl} onChange={(e) => setForm({ ...form, githubUrl: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
          </div>
          <div>
            <label className="block text-xs text-[#8C9BAA]">Instagram URL</label>
            <input value={form.instagramUrl} onChange={(e) => setForm({ ...form, instagramUrl: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
          </div>
        </div>
      </section>

      {/* SEO Defaults */}
      <section className="space-y-4 border border-white/10 bg-[#14181E] p-6 text-sm">
        <h2 className="font-mono text-xs uppercase tracking-wider text-[#D7FF64]">03 // SEO Defaults</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-xs text-[#8C9BAA]">Default SEO Title</label>
            <input value={form.seoTitleDefault} onChange={(e) => setForm({ ...form, seoTitleDefault: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
          </div>
          <div>
            <label className="block text-xs text-[#8C9BAA]">Default Meta Description</label>
            <textarea rows={2} value={form.seoDescriptionDefault} onChange={(e) => setForm({ ...form, seoDescriptionDefault: e.target.value })} className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
          </div>
          <div>
            <label className="block text-xs text-[#8C9BAA]">Open Graph Image URL</label>
            <input value={form.ogImageUrl} onChange={(e) => setForm({ ...form, ogImageUrl: e.target.value })} placeholder="/uploads/og-image.png" className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white" />
          </div>
        </div>
      </section>

      {/* Smart Promo Slide-in Card */}
      <section className="space-y-5 border border-white/10 bg-[#14181E] p-6 text-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#D7FF64]">
              04 // Smart Promo Slide-in Card
            </h2>
            <p className="mt-1 text-xs text-[#8C9BAA]">
              Kartu promo elegan yang muncul halus di pojok kiri bawah setelah pengunjung scroll atau beberapa detik. Aman SEO &amp; muncul 1× per sesi.
            </p>
          </div>
          <label className="inline-flex cursor-pointer items-center gap-3 border border-white/15 bg-[#101216] px-3.5 py-2">
            <input
              type="checkbox"
              checked={form.promoEnabled}
              onChange={(e) => setForm({ ...form, promoEnabled: e.target.checked })}
              className="h-4 w-4 accent-[#D7FF64]"
            />
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-white">
              {form.promoEnabled ? "Active (ON)" : "Disabled (OFF)"}
            </span>
          </label>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs text-[#8C9BAA]">Badge Label (ID)</label>
            <input
              value={form.promoBadgeId}
              onChange={(e) => setForm({ ...form, promoBadgeId: e.target.value })}
              placeholder="PROMO & ESTIMASI GRATIS"
              className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-[#8C9BAA]">Badge Label (EN)</label>
            <input
              value={form.promoBadgeEn}
              onChange={(e) => setForm({ ...form, promoBadgeEn: e.target.value })}
              placeholder="FREE ESTIMATION"
              className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-[#8C9BAA]">Promo Title (ID)</label>
            <input
              value={form.promoTitleId}
              onChange={(e) => setForm({ ...form, promoTitleId: e.target.value })}
              className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-[#8C9BAA]">Promo Title (EN)</label>
            <input
              value={form.promoTitleEn}
              onChange={(e) => setForm({ ...form, promoTitleEn: e.target.value })}
              className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-[#8C9BAA]">Description (ID)</label>
            <textarea
              rows={2}
              value={form.promoDescriptionId}
              onChange={(e) => setForm({ ...form, promoDescriptionId: e.target.value })}
              className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-[#8C9BAA]">Description (EN)</label>
            <textarea
              rows={2}
              value={form.promoDescriptionEn}
              onChange={(e) => setForm({ ...form, promoDescriptionEn: e.target.value })}
              className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-[#8C9BAA]">CTA Button Text (ID)</label>
            <input
              value={form.promoCtaLabelId}
              onChange={(e) => setForm({ ...form, promoCtaLabelId: e.target.value })}
              placeholder="Coba Estimator Gratis"
              className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-[#8C9BAA]">CTA Button Text (EN)</label>
            <input
              value={form.promoCtaLabelEn}
              onChange={(e) => setForm({ ...form, promoCtaLabelEn: e.target.value })}
              placeholder="Try Free Estimator"
              className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-[#8C9BAA]">CTA Target URL (e.g. /estimator, #contact, atau https://wa.me/...)</label>
            <input
              value={form.promoCtaUrl}
              onChange={(e) => setForm({ ...form, promoCtaUrl: e.target.value })}
              placeholder="/estimator"
              className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-[#8C9BAA]">Delay Muncul (detik, 3–60)</label>
            <input
              type="number"
              min={3}
              max={60}
              value={form.promoDelaySeconds}
              onChange={(e) => setForm({ ...form, promoDelaySeconds: Number(e.target.value) })}
              className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs text-[#8C9BAA]">Optional Promo Image URL (copy dari Media Library)</label>
            <input
              value={form.promoImageUrl}
              onChange={(e) => setForm({ ...form, promoImageUrl: e.target.value })}
              placeholder="Kosongkan jika ingin tampilan teks editorial bersih"
              className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white"
            />
          </div>
        </div>

        {/* Live Mini Preview */}
        <div className="border-t border-white/10 pt-4">
          <p className="mb-3 font-mono text-[10px] uppercase tracking-wider text-[#8C9BAA]">
            Live Preview (Tampilan di Website Publik)
          </p>
          <div className="max-w-sm border border-white/15 bg-[#101216]">
            <div className="h-[2px] w-full bg-[#D7FF64]" />
            {form.promoImageUrl.trim() && (
              <div className="aspect-[16/9] w-full overflow-hidden border-b border-white/10 bg-[#14181E]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={form.promoImageUrl}
                  alt="Promo preview"
                  className="h-full w-full object-cover"
                />
              </div>
            )}
            <div className="p-4">
              {form.promoBadgeId && (
                <div className="mb-2 inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D7FF64]">
                  <Sparkles className="h-3 w-3" />
                  <span>{form.promoBadgeId}</span>
                </div>
              )}
              <p className="font-editorial text-sm font-semibold text-[#F2F3EE]">
                {form.promoTitleId || "Judul Promo"}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#8C9BAA]">
                {form.promoDescriptionId || "Deskripsi singkat promo atau pengumuman."}
              </p>
              <div className="mt-3 flex items-center gap-2">
                <span className="inline-flex flex-1 items-center justify-center gap-1.5 bg-[#D7FF64] px-3 py-2 text-xs font-semibold text-[#101216]">
                  <span>{form.promoCtaLabelId || "Lihat Detail"}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
                <span className="border border-white/15 px-3 py-2 text-xs text-[#8C9BAA]">Nanti</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </form>

      {/* Admin Account & Password Security */}
      <form onSubmit={handleAccountSave} className="space-y-4 border border-white/10 bg-[#14181E] p-6 text-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#D7FF64]">
              05 // Admin Account &amp; Password
            </h2>
            <p className="mt-1 text-xs text-[#8C9BAA]">
              Ubah nama, email login (username), atau password administrator Anda. Password saat ini wajib diisi untuk konfirmasi.
            </p>
          </div>
          <button
            type="submit"
            disabled={savingAccount}
            className="inline-flex items-center gap-2 bg-[#D7FF64] px-4 py-2 text-xs font-semibold text-[#101216] disabled:opacity-50"
          >
            <KeyRound className="h-4 w-4" />
            <span>{savingAccount ? "Updating..." : "Update Credentials"}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs text-[#8C9BAA]">Display Name</label>
            <input
              required
              value={accountForm.name}
              onChange={(e) => setAccountForm({ ...accountForm, name: e.target.value })}
              className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-[#8C9BAA]">Admin Email (Username Login)</label>
            <input
              type="email"
              required
              value={accountForm.email}
              onChange={(e) => setAccountForm({ ...accountForm, email: e.target.value })}
              className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div>
            <label className="block text-xs text-[#8C9BAA]">Current Password *</label>
            <input
              type="password"
              required
              autoComplete="current-password"
              value={accountForm.currentPassword}
              onChange={(e) => setAccountForm({ ...accountForm, currentPassword: e.target.value })}
              placeholder="••••••••••••"
              className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-[#8C9BAA]">New Password (min 10 chars)</label>
            <input
              type="password"
              autoComplete="new-password"
              value={accountForm.newPassword}
              onChange={(e) => setAccountForm({ ...accountForm, newPassword: e.target.value })}
              placeholder="Kosongkan jika tidak diubah"
              className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-[#8C9BAA]">Confirm New Password</label>
            <input
              type="password"
              autoComplete="new-password"
              value={accountForm.confirmPassword}
              onChange={(e) => setAccountForm({ ...accountForm, confirmPassword: e.target.value })}
              placeholder="Ulangi password baru"
              className="mt-1 w-full border border-white/15 bg-[#101216] px-3 py-2 text-white"
            />
          </div>
        </div>
      </form>

      <AdminToast message={toast?.msg || null} type={toast?.type} onClose={() => setToast(null)} />
    </div>
  );
}
