"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Sparkles, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useApp } from "@/context/AppContext";

interface PromoPayload {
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
  promoImageUrl: string | null;
  promoDelaySeconds: number;
  version?: string;
}

const DISMISS_STORAGE_KEY = "vinslab_promo_dismissed";

export function PromoSlideInCard() {
  const { locale } = useApp();
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();

  const [promo, setPromo] = useState<PromoPayload | null>(null);
  const [visible, setVisible] = useState(false);

  // Fetch promo config once on mount for public pages
  useEffect(() => {
    let active = true;
    fetch("/api/promo")
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        if (data?.ok && data.promo && data.promo.promoEnabled) {
          setPromo(data.promo as PromoPayload);
        }
      })
      .catch(() => {
        // Fail silently so promo card never interrupts browsing
      });
    return () => {
      active = false;
    };
  }, []);

  // Smart trigger: show after delay OR 32% scroll (with 3s minimum grace period)
  useEffect(() => {
    if (!promo || !promo.promoEnabled) return;

    // Don't show if user is already on the destination page (e.g. /estimator)
    const cleanTarget = (promo.promoCtaUrl || "").split("?")[0].split("#")[0];
    if (cleanTarget && cleanTarget.startsWith("/") && pathname === cleanTarget) {
      setVisible(false);
      return;
    }

    // Check if dismissed in this session (re-shows if admin updated promo content)
    const dismissedVersion =
      typeof window !== "undefined" ? window.sessionStorage.getItem(DISMISS_STORAGE_KEY) : null;
    const currentVersion = promo.version || "v1";
    if (dismissedVersion === currentVersion) {
      return;
    }

    const delayMs = Math.max(3, Math.min(60, promo.promoDelaySeconds || 7)) * 1000;
    const mountedAt = Date.now();
    let triggered = false;

    const triggerShow = () => {
      if (triggered) return;
      triggered = true;
      setVisible(true);
    };

    const timer = window.setTimeout(triggerShow, delayMs);

    const handleScroll = () => {
      if (triggered) return;
      if (Date.now() - mountedAt < 3000) return;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable > 200 && window.scrollY / scrollable >= 0.32) {
        triggerShow();
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [promo, pathname]);

  const handleDismiss = () => {
    setVisible(false);
    if (typeof window !== "undefined" && promo) {
      window.sessionStorage.setItem(DISMISS_STORAGE_KEY, promo.version || "v1");
    }
  };

  if (!promo || !promo.promoEnabled) return null;

  const badge = locale === "id" ? promo.promoBadgeId : promo.promoBadgeEn;
  const title = locale === "id" ? promo.promoTitleId : promo.promoTitleEn;
  const description = locale === "id" ? promo.promoDescriptionId : promo.promoDescriptionEn;
  const ctaLabel = locale === "id" ? promo.promoCtaLabelId : promo.promoCtaLabelEn;
  const ctaUrl = promo.promoCtaUrl?.trim() || "/estimator";
  const isExternal = /^https?:\/\//i.test(ctaUrl);

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          role="dialog"
          aria-label={title}
          aria-live="polite"
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.98 }}
          animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.98 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-20 left-4 right-4 z-40 sm:bottom-7 sm:left-7 sm:right-auto sm:w-[360px]"
        >
          <div className="relative overflow-hidden border border-border-strong bg-bg-primary/95 shadow-2xl backdrop-blur-md">
            {/* Electric lime top accent line */}
            <div className="h-[2px] w-full bg-[#D7FF64]" />

            {/* Close button */}
            <button
              type="button"
              onClick={handleDismiss}
              aria-label={locale === "id" ? "Tutup promo" : "Dismiss promotion"}
              className="absolute top-3 right-3 z-10 inline-flex h-7 w-7 items-center justify-center border border-border-subtle bg-bg-surface/90 text-fg-muted transition-colors hover:border-border-strong hover:text-fg-primary"
            >
              <X className="h-3.5 w-3.5" />
            </button>

            {/* Optional Promo Image */}
            {promo.promoImageUrl && (
              <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-border-subtle bg-bg-surface">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={promo.promoImageUrl}
                  alt={title}
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <div className="p-5">
              {badge && (
                <div className="mb-2.5 inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.16em] text-accent uppercase">
                  <Sparkles className="h-3 w-3" />
                  <span>{badge}</span>
                </div>
              )}

              <h3 className="pr-6 font-editorial text-base font-semibold leading-snug text-fg-primary">
                {title}
              </h3>

              {description && (
                <p className="mt-2 text-xs leading-relaxed text-fg-muted">
                  {description}
                </p>
              )}

              <div className="mt-4 flex items-center gap-2.5">
                {isExternal ? (
                  <a
                    href={ctaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleDismiss}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 bg-[#D7FF64] px-4 py-2.5 text-xs font-semibold text-[#101216] transition-opacity hover:opacity-90"
                  >
                    <span>{ctaLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <Link
                    href={ctaUrl}
                    onClick={handleDismiss}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 bg-[#D7FF64] px-4 py-2.5 text-xs font-semibold text-[#101216] transition-opacity hover:opacity-90"
                  >
                    <span>{ctaLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                )}

                <button
                  type="button"
                  onClick={handleDismiss}
                  className="border border-border-subtle px-3 py-2.5 text-xs text-fg-muted transition-colors hover:border-border-strong hover:text-fg-primary"
                >
                  {locale === "id" ? "Nanti" : "Later"}
                </button>
              </div>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
