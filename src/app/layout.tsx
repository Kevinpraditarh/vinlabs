import type { Metadata, Viewport } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/manrope";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { SITE_CONFIG } from "@/data/site";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#101216" },
    { media: "(prefers-color-scheme: light)", color: "#F2F3EE" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: "Vinslab Teknologi Indonesia — Engineering Possibilities. Building What’s Next.",
    template: "%s | Vinslab Teknologi Indonesia",
  },
  description:
    "Vinslab Teknologi Indonesia (vinslab.my.id) adalah perusahaan teknologi digital dan rekayasa perangkat lunak yang membantu organisasi mengubah tantangan bisnis kompleks menjadi solusi digital yang cerdas, aman, dan terukur.",
  keywords: [
    "Vinslab",
    "Vinslab Teknologi Indonesia",
    "vinslab.my.id",
    "Software Engineering Indonesia",
    "Custom Software Development",
    "Enterprise Systems Integration",
    "AI Business Process Automation",
    "Digital Transformation Indonesia",
    "Web Application Development",
    "Cloud Solutions",
  ],
  authors: [{ name: SITE_CONFIG.companyName, url: SITE_CONFIG.siteUrl }],
  creator: SITE_CONFIG.companyName,
  publisher: SITE_CONFIG.companyName,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/icon", sizes: "96x96", type: "image/png" },
      { url: "/brand/vinslab-app-icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/icon",
    apple: [{ url: "/apple-icon", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    alternateLocale: ["en_US"],
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.companyName,
    title: "Vinslab Teknologi Indonesia — Engineering Possibilities. Building What’s Next.",
    description:
      "We turn complex challenges into intelligent digital solutions through engineering, innovation, and purposeful technology.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vinslab Teknologi Indonesia — Digital Technology & Engineering",
    description:
      "Engineering Possibilities. Building What’s Next. Premium software engineering, enterprise integration, and purposeful digital solutions.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "q3AxbxNmlPqHj6ZSDrt0GJSTNMJW10IVBCDDntU0uXE",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    name: SITE_CONFIG.companyName,
    alternateName: SITE_CONFIG.brandName,
    url: SITE_CONFIG.siteUrl,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_CONFIG.siteUrl}/brand/gbp/01-vinslab-logo-square.png`,
      width: 1080,
      height: 1080,
    },
    image: `${SITE_CONFIG.siteUrl}/brand/gbp/02-vinslab-cover-banner.png`,
    email: SITE_CONFIG.contactEmail,
    telephone: "+62-895-6380-40894",
    founder: {
      "@type": "Person",
      name: "M. Kevin Pradita Ramadhan Hidayat",
      url: "https://kevinpraditarh.vinslab.my.id",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jl. Raya Putat Gede Barat 2 No. 6A",
      addressLocality: "Surabaya",
      addressRegion: "Jawa Timur",
      addressCountry: "ID",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -7.2871700600734375,
      longitude: 112.69729953742764,
    },
    areaServed: "Indonesia",
    sameAs: [
      "https://github.com/Kevinpraditarh",
      "https://kevinpraditarh.vinslab.my.id",
    ],
    description:
      "Vinslab Teknologi Indonesia adalah perusahaan teknologi digital dan rekayasa perangkat lunak berbasis di Surabaya, Jawa Timur, yang membantu organisasi membangun sistem enterprise, aplikasi web & mobile, integrasi API, otomasi AI, dan infrastruktur cloud.",
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.companyName,
    url: SITE_CONFIG.siteUrl,
    inLanguage: ["id-ID", "en-US"],
  };

  return (
    <html lang="id" data-theme="dark" suppressHydrationWarning>
      <body className="min-h-screen bg-bg-primary text-fg-primary antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <AppProvider>
          <SiteChrome>{children}</SiteChrome>
        </AppProvider>
      </body>
    </html>
  );
}
