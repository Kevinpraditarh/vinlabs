"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import type { InquiryPrefill, Locale, LocalizedText } from "@/types/content";

type Theme = "dark" | "light";

interface AppContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  t: (text: LocalizedText) => string;
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  inquiryPrefill: InquiryPrefill | null;
  setInquiryPrefill: (prefill: InquiryPrefill | null) => void;
  navigateToContactWithPrefill: (prefill: InquiryPrefill) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("id");
  const [theme, setThemeState] = useState<Theme>("dark");
  const [inquiryPrefill, setInquiryPrefill] = useState<InquiryPrefill | null>(null);

  useEffect(() => {
    try {
      const savedLocale = window.localStorage.getItem("vinlabs-locale");
      if (savedLocale === "id" || savedLocale === "en") {
        setLocaleState(savedLocale);
        document.documentElement.lang = savedLocale;
      } else {
        document.documentElement.lang = "id";
      }

      const savedTheme = window.localStorage.getItem("vinlabs-theme");
      if (savedTheme === "dark" || savedTheme === "light") {
        setThemeState(savedTheme);
        document.documentElement.setAttribute("data-theme", savedTheme);
      } else {
        document.documentElement.setAttribute("data-theme", "dark");
      }
    } catch {
      document.documentElement.lang = "id";
      document.documentElement.setAttribute("data-theme", "dark");
    }
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    document.documentElement.lang = next;
    try {
      window.localStorage.setItem("vinlabs-locale", next);
    } catch {
      // ignore storage failure
    }
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === "id" ? "en" : "id");
  }, [locale, setLocale]);

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      window.localStorage.setItem("vinlabs-theme", next);
    } catch {
      // ignore storage failure
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [theme, setTheme]);

  const t = useCallback(
    (text: LocalizedText) => {
      return text[locale];
    },
    [locale]
  );

  const navigateToContactWithPrefill = useCallback((prefill: InquiryPrefill) => {
    setInquiryPrefill(prefill);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.location.href = "/#contact";
    }
  }, []);

  return (
    <AppContext.Provider
      value={{
        locale,
        setLocale,
        toggleLocale,
        t,
        theme,
        setTheme,
        toggleTheme,
        inquiryPrefill,
        setInquiryPrefill,
        navigateToContactWithPrefill,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used within AppProvider");
  }
  return ctx;
}
