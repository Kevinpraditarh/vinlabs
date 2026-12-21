"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import { PromoSlideInCard } from "@/components/ui/PromoSlideInCard";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin");

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-[#D7FF64] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#101216]"
      >
        Skip to main content
      </a>
      <CustomCursor />
      <Navbar />
      <main id="main-content">{children}</main>
      <Footer />
      <PromoSlideInCard />
      <FloatingWhatsApp />
    </>
  );
}
