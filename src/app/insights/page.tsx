import type { Metadata } from "next";
import { InsightsIndexClient } from "@/components/pages/InsightsIndexClient";
import { getPublicInsights } from "@/lib/cms";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Behind the Build — Engineering Journal",
  description:
    "Technical architecture stories, engineering decisions, security practices, and product development notes from Vinlabs Teknologi Indonesia.",
  alternates: { canonical: "/insights" },
};

export default async function InsightsPage() {
  const articles = await getPublicInsights();
  return <InsightsIndexClient articles={articles} />;
}
