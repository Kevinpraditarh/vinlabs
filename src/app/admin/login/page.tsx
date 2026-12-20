"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, ArrowRight, ShieldCheck } from "lucide-react";
import { VinslabLogo } from "@/components/ui/VinslabLogo";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setError(data.error || "Authentication failed.");
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Network error while contacting authentication server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#101216] bg-tech-grid px-4 py-12 text-[#F2F3EE]">
      <div className="w-full max-w-md border border-white/12 bg-[#14181E] p-8 sm:p-10">
        <div className="flex items-center justify-between border-b border-white/10 pb-6">
          <VinslabLogo forceDark />
          <span className="border border-[#D7FF64]/40 bg-[#D7FF64]/10 px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-wider text-[#D7FF64]">
            ADMIN
          </span>
        </div>

        <div className="mt-7">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8C9BAA]">
            VINSLAB CONTROL CENTER
          </p>
          <h1 className="font-editorial mt-2 text-2xl font-semibold text-[#F2F3EE]">
            Administrator Sign In
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-[#8C9BAA]">
            Restricted access for authorized Vinslab Teknologi Indonesia administrators.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-7 space-y-5">
          <div>
            <label htmlFor="admin-email" className="block text-xs font-medium text-[#CFD5DB]">
              Administrator Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@VINSLAB.MY.ID"
              className="mt-2 w-full border border-white/15 bg-[#101216] px-4 py-3 text-sm text-white placeholder:text-[#8C9BAA]/60 focus:border-[#D7FF64] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="block text-xs font-medium text-[#CFD5DB]">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="mt-2 w-full border border-white/15 bg-[#101216] px-4 py-3 text-sm text-white placeholder:text-[#8C9BAA]/60 focus:border-[#D7FF64] focus:outline-none"
            />
          </div>

          {error && (
            <div
              role="alert"
              className="border border-red-400/50 bg-red-500/10 p-3 text-xs text-red-200"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 bg-[#D7FF64] px-5 py-3.5 text-sm font-semibold text-[#101216] transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            <Lock className="h-4 w-4" />
            <span>{loading ? "Signing In..." : "Sign In to Control Center"}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <div className="mt-8 flex items-center gap-2 border-t border-white/10 pt-5 font-mono text-[0.68rem] text-[#8C9BAA]">
          <ShieldCheck className="h-4 w-4 shrink-0 text-[#D7FF64]" />
          <span>Protected by HttpOnly sessions, rate limiting &amp; audit logging.</span>
        </div>
      </div>
    </div>
  );
}
