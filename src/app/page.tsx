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
import { ContactSection } from "@/components/sections/ContactSection";
import { SITE_CONFIG } from "@/data/site";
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
    name: "Vinslab Teknologi Indonesia Capabilities",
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
      <ContactSection />
    </>
  );
}
