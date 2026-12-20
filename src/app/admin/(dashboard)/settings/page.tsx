"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { KeyRound, Save } from "lucide-react";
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
    </form>

      {/* Admin Account & Password Security */}
      <form onSubmit={handleAccountSave} className="space-y-4 border border-white/10 bg-[#14181E] p-6 text-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <h2 className="font-mono text-xs uppercase tracking-wider text-[#D7FF64]">
              04 // Admin Account &amp; Password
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
