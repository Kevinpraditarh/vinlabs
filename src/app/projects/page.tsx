import type { Metadata } from "next";
import { ProjectsIndexClient } from "@/components/pages/ProjectsIndexClient";
import { getPublicProjects } from "@/lib/cms";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Selected Work & Case Studies",
  description:
    "Explore Vinlabs Teknologi Indonesia's engineering case studies, reference architectures, and digital solution blueprints.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const projects = await getPublicProjects();
  return <ProjectsIndexClient projects={projects} />;
}
