import type { Metadata } from "next";
import { ProjectsIndexClient } from "@/components/pages/ProjectsIndexClient";
import { getPublicProjects } from "@/lib/cms";
import { SITE_CONFIG } from "@/data/site";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Portofolio Proyek Software, SIM RS, HRIS, Mini ERP & Aplikasi Mobile",
  description:
    "Jelajahi studi kasus dan portofolio proyek nyata Vinslab Teknologi Indonesia: SIM RS terintegrasi BPJS, aplikasi mobile pasien Bersamamu, evoHRIS, E-SdmMU, BGTech Mini ERP, dan Nadine PTPN I.",
  keywords: [
    "portofolio software house surabaya",
    "studi kasus pembuatan simrs",
    "contoh aplikasi hris dan presensi mobile",
    "portofolio mini erp indonesia",
    "jasa pembuatan aplikasi flutter android ios",
  ],
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Portofolio Proyek & Studi Kasus | Vinslab Teknologi Indonesia",
    description:
      "Studi kasus nyata pengembangan SIM RS, aplikasi mobile kesehatan, HRIS, Mini ERP, dan sistem e-Office oleh Vinslab Teknologi Indonesia.",
    url: `${SITE_CONFIG.siteUrl}/projects`,
  },
};

export default async function ProjectsPage() {
  const projects = await getPublicProjects();
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/$/, "");

  const projectsJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        name: "Portofolio Proyek Vinslab Teknologi Indonesia",
        url: `${baseUrl}/projects`,
        description:
          "Koleksi proyek perangkat lunak enterprise, web, dan mobile yang dibangun oleh Vinslab Teknologi Indonesia.",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Beranda", item: baseUrl },
          { "@type": "ListItem", position: 2, name: "Portofolio Proyek", item: `${baseUrl}/projects` },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectsJsonLd) }}
      />
      <ProjectsIndexClient projects={projects} />
    </>
  );
}
