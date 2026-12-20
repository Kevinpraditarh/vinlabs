"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { NAV_ITEMS } from "@/data/site";
import { VinlabsLogo } from "@/components/ui/VinlabsLogo";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function Navbar() {
  const { locale, setLocale, t, theme, toggleTheme } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };

    if (mobileOpen) {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
      window.addEventListener("resize", handleResize);
    } else {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    }

    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[60] transition-colors duration-300 ${
          mobileOpen
            ? "border-b border-border-subtle bg-bg-primary"
            : scrolled
            ? "border-b border-border-subtle bg-bg-primary/88 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
      <div className="mx-auto flex h-20 max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link
          href="/"
          aria-label="Vinlabs Teknologi Indonesia — Home"
          className="focus-visible:outline-offset-4"
        >
          <VinlabsLogo />
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group relative py-2 text-[0.84rem] font-medium tracking-wide text-fg-secondary transition-colors hover:text-fg-primary"
            >
              {t(item.label)}
              <span className="absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-[#D7FF64] transition-transform duration-200 group-hover:scale-x-100" />
            </Link>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="hidden items-center gap-3 lg:flex">
          {/* Language Switcher */}
          <div
            role="group"
            aria-label="Language switcher"
            className="flex items-center border border-border-subtle bg-bg-surface/70 p-0.5 font-mono text-[0.72rem]"
          >
            <button
              type="button"
              onClick={() => setLocale("id")}
              aria-pressed={locale === "id"}
              className={`px-2.5 py-1 transition-colors ${
                locale === "id"
                  ? "badge-lime font-semibold"
                  : "text-fg-muted hover:text-fg-primary"
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              className={`px-2.5 py-1 transition-colors ${
                locale === "en"
                  ? "badge-lime font-semibold"
                  : "text-fg-muted hover:text-fg-primary"
              }`}
            >
              EN
            </button>
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            className="flex h-9 w-9 items-center justify-center border border-border-subtle bg-bg-surface/70 text-fg-secondary transition-colors hover:border-border-strong hover:text-fg-primary"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Primary CTA */}
          <MagneticButton
            href="/#contact"
            className="badge-lime inline-flex items-center gap-2 px-4 py-2.5 text-[0.82rem] font-semibold tracking-wide transition-opacity hover:opacity-90"
          >
            <span>{locale === "id" ? "Mulai Proyek" : "Start a Project"}</span>
            <ArrowUpRight className="h-4 w-4" />
          </MagneticButton>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setLocale(locale === "id" ? "en" : "id")}
            className="border border-border-subtle bg-bg-surface px-2.5 py-1.5 font-mono text-xs font-medium text-fg-primary"
            aria-label="Toggle language"
          >
            {locale.toUpperCase()}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            className="flex h-9 w-9 items-center justify-center border border-border-subtle bg-bg-surface text-fg-primary"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="flex h-9 w-9 items-center justify-center border border-border-subtle bg-bg-surface text-fg-primary"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
      </header>

      {/* Mobile Navigation Drawer — sibling of <header> so backdrop-filter never traps fixed height */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label={locale === "id" ? "Menu navigasi mobile" : "Mobile navigation menu"}
          className="fixed inset-x-0 top-20 bottom-0 z-[55] h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain bg-bg-primary px-6 py-8 pb-[max(2rem,env(safe-area-inset-bottom))] lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-border-subtle">
            {NAV_ITEMS.map((item, idx) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between py-4 font-editorial text-2xl font-medium text-fg-primary transition-colors hover:text-accent"
              >
                <span>{t(item.label)}</span>
                <span className="font-mono text-xs text-fg-muted">0{idx + 1}</span>
              </Link>
            ))}
          </nav>

          <div className="mt-8 flex flex-col gap-4 border-t border-border-subtle pt-6">
            <Link
              href="/#contact"
              onClick={() => setMobileOpen(false)}
              className="badge-lime flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold"
            >
              <span>{locale === "id" ? "Mulai Proyek" : "Start a Project"}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <div className="flex items-center justify-between text-xs text-fg-muted">
              <span className="font-mono">vinslab.my.id</span>
              <span>{locale === "id" ? "Bahasa Indonesia / English" : "English / Bahasa Indonesia"}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
