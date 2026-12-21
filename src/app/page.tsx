import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { ClientsShowcaseSection } from "@/components/sections/ClientsShowcaseSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { VinslabDigitalUniverseSection } from "@/components/sections/VinslabDigitalUniverseSection";
import { SolutionExplorerSection } from "@/components/sections/SolutionExplorerSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { SelectedWorkSection } from "@/components/sections/SelectedWorkSection";
import { EngineeringJournalSection } from "@/components/sections/EngineeringJournalSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { TechnologyEcosystemSection } from "@/components/sections/TechnologyEcosystemSection";
import { DigitalMaturityAssessmentSection } from "@/components/sections/DigitalMaturityAssessmentSection";
import { TrustCredibilitySection } from "@/components/sections/TrustCredibilitySection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { SITE_CONFIG } from "@/data/site";
import { FAQ_ITEMS } from "@/data/faq";
import {
  getPublicClients,
  getPublicInsights,
  getPublicProjects,
  getPublicServices,
  getPublicTestimonials,
} from "@/lib/cms";

export const revalidate = 300;

export default async function HomePage() {
  const [services, projects, insights, testimonials, clients] = await Promise.all([
    getPublicServices(),
    getPublicProjects(),
    getPublicInsights(),
    getPublicTestimonials(),
    getPublicClients(),
  ]);

  const serviceCatalogJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Layanan Software Engineering Vinslab Teknologi Indonesia",
    itemListElement: services.map((service, index) => ({
      "@type": "Service",
      position: index + 1,
      name: service.title.id || service.title.en,
      alternateName: service.title.en,
      description: service.shortDescription.id || service.shortDescription.en,
      areaServed: "Indonesia",
      provider: {
        "@type": "Organization",
        name: SITE_CONFIG.companyName,
        url: SITE_CONFIG.siteUrl,
      },
    })),
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question.id,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer.id,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceCatalogJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <HeroSection />
      <ClientsShowcaseSection clients={clients} />
      <AboutSection />
      <CapabilitiesSection services={services} />
      <VinslabDigitalUniverseSection />
      <SolutionExplorerSection />
      <IndustriesSection />
      <SelectedWorkSection projects={projects} />
      <EngineeringJournalSection articles={insights} />
      <ProcessSection />
      <TechnologyEcosystemSection />
      <DigitalMaturityAssessmentSection />
      <TrustCredibilitySection testimonials={testimonials} clients={clients} />
      <FaqSection />
      <ContactSection />
    </>
  );
}
