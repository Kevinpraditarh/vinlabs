import React from "react";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { CapabilitiesSection } from "@/components/sections/CapabilitiesSection";
import { VinlabsDigitalUniverseSection } from "@/components/sections/VinlabsDigitalUniverseSection";
import { SolutionExplorerSection } from "@/components/sections/SolutionExplorerSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { SelectedWorkSection } from "@/components/sections/SelectedWorkSection";
import { EngineeringJournalSection } from "@/components/sections/EngineeringJournalSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { TechnologyEcosystemSection } from "@/components/sections/TechnologyEcosystemSection";
import { DigitalMaturityAssessmentSection } from "@/components/sections/DigitalMaturityAssessmentSection";
import { TrustCredibilitySection } from "@/components/sections/TrustCredibilitySection";
import { ContactSection } from "@/components/sections/ContactSection";
import { SITE_CONFIG } from "@/data/site";
import {
  getPublicClients,
  getPublicInsights,
  getPublicProjects,
  getPublicServices,
  getPublicTestimonials,
} from "@/lib/cms";

export const dynamic = "force-dynamic";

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
    name: "Vinlabs Teknologi Indonesia Capabilities",
    itemListElement: services.map((service, index) => ({
      "@type": "Service",
      position: index + 1,
      name: service.title.en,
      description: service.shortDescription.en,
      provider: {
        "@type": "Organization",
        name: SITE_CONFIG.companyName,
        url: SITE_CONFIG.siteUrl,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceCatalogJsonLd) }}
      />
      <HeroSection />
      <AboutSection />
      <CapabilitiesSection services={services} />
      <VinlabsDigitalUniverseSection />
      <SolutionExplorerSection />
      <IndustriesSection />
      <SelectedWorkSection projects={projects} />
      <EngineeringJournalSection articles={insights} />
      <ProcessSection />
      <TechnologyEcosystemSection />
      <DigitalMaturityAssessmentSection />
      <TrustCredibilitySection testimonials={testimonials} clients={clients} />
      <ContactSection />
    </>
  );
}
