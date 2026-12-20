"use client";

import React from "react";
import { MessageSquare } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { SITE_CONFIG } from "@/data/site";

export function FloatingWhatsApp() {
  const { locale } = useApp();
  const phone = SITE_CONFIG.whatsappNumber.replace(/[^\d]/g, "");
  if (!phone) return null;

  const greeting =
    locale === "id"
      ? "Halo Tim Vinslab, saya ingin berdiskusi mengenai solusi digital / pengembangan sistem."
      : "Hello Vinslab Team, I would like to discuss a digital solution / software engineering project.";

  const href = `https://wa.me/${phone}?text=${encodeURIComponent(greeting)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={locale === "id" ? "Hubungi Vinslab via WhatsApp" : "Chat with Vinslab on WhatsApp"}
      className="group fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 border border-border-strong bg-bg-primary/95 px-4 py-3 text-xs font-semibold text-fg-primary shadow-2xl backdrop-blur-md transition-all hover:border-[#D7FF64] hover:bg-bg-surface sm:right-7 sm:bottom-7"
    >
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D7FF64] opacity-60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D7FF64]" />
      </span>
      <MessageSquare className="h-4 w-4 text-accent" />
      <span className="hidden sm:inline">
        {locale === "id" ? "Diskusi via WhatsApp" : "Chat on WhatsApp"}
      </span>
      <span className="sm:hidden">WhatsApp</span>
    </a>
  );
}
