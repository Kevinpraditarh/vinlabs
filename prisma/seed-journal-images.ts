import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const updates = [
    {
      slug: "designing-resilient-enterprise-integrations",
      coverImageUrl: "/images/insights/enterprise-integrations.jpg",
    },
    {
      slug: "security-and-performance-by-default-in-web-platforms",
      coverImageUrl: "/images/insights/web-security-performance.jpg",
    },
    {
      slug: "pragmatic-ai-adoption-for-enterprise-workflows",
      coverImageUrl: "/images/insights/pragmatic-ai-workflows.jpg",
    },
  ];

  for (const u of updates) {
    const res = await prisma.insight.updateMany({
      where: { slug: u.slug },
      data: { coverImageUrl: u.coverImageUrl },
    });
    console.log(`[journal-images] ${u.slug} -> ${u.coverImageUrl} (${res.count} updated)`);
  }
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
