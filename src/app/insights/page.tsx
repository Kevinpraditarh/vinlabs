import type { Metadata } from "next";
import { InsightsIndexClient } from "@/components/pages/InsightsIndexClient";
import { getPublicInsights } from "@/lib/cms";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Behind the Build — Engineering Journal",
  description:
    "Technical architecture stories, engineering decisions, security practices, and product development notes from Vinslab Teknologi Indonesia.",
  alternates: { canonical: "/insights" },
};

export default async function InsightsPage() {
  const articles = await getPublicInsights();
  return <InsightsIndexClient articles={articles} />;
}
