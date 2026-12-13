import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { SERVICES } from "../src/data/services";
import { CASE_STUDIES } from "../src/data/projects";
import { JOURNAL_ARTICLES } from "../src/data/journal";
import { SITE_CONFIG } from "../src/data/site";

const prisma = new PrismaClient();

function journalSectionsToHtml(
  sections: (typeof JOURNAL_ARTICLES)[number]["sections"],
  locale: "id" | "en"
): string {
  return sections
    .map((sec) => {
      const heading = `<h2>${sec.heading[locale]}</h2>`;
      const paras = sec.paragraphs.map((p) => `<p>${p[locale]}</p>`).join("\n");
      const callout = sec.callout
        ? `<blockquote><strong>${sec.callout.label[locale]}</strong><br/>${sec.callout.content[locale]}</blockquote>`
        : "";
      return `${heading}\n${paras}\n${callout}`;
    })
    .join("\n\n");
}

async function main() {
  const adminEmail = (process.env.ADMIN_SEED_EMAIL || "").trim().toLowerCase();
  const adminPassword = process.env.ADMIN_SEED_PASSWORD || "";
  const adminName = (process.env.ADMIN_SEED_NAME || "Vinlabs Administrator").trim();

  if (!adminEmail || adminPassword.length < 10) {
    throw new Error(
      "ADMIN_SEED_EMAIL and ADMIN_SEED_PASSWORD (min 10 chars) must be set in environment variables before running db:seed."
    );
  }

  // 1. Provision initial administrator (idempotent)
  const passwordHash = await bcrypt.hash(adminPassword, 12);
  await prisma.adminUser.upsert({
    where: { email: adminEmail },
    update: { name: adminName, isActive: true },
    create: {
      email: adminEmail,
      name: adminName,
      passwordHash,
      role: "SUPER_ADMIN",
      isActive: true,
    },
  });
  console.log(`[seed] Administrator ready: ${adminEmail}`);

  // 2. Seed default website settings
  await prisma.siteSetting.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      companyName: SITE_CONFIG.companyName,
      brandName: SITE_CONFIG.brandName,
      tagline: "Engineering Possibilities. Building What’s Next.",
      contactEmail: SITE_CONFIG.contactEmail,
      whatsappNumber: SITE_CONFIG.whatsappNumber,
      officeAddressId: SITE_CONFIG.placeholders.officeAddress.id,
      officeAddressEn: SITE_CONFIG.placeholders.officeAddress.en,
      businessHoursId: SITE_CONFIG.placeholders.businessHours.id,
      businessHoursEn: SITE_CONFIG.placeholders.businessHours.en,
      linkedinUrl: SITE_CONFIG.socialLinks[0]?.href || "https://linkedin.com",
      githubUrl: SITE_CONFIG.socialLinks[1]?.href || "https://github.com",
      instagramUrl: SITE_CONFIG.socialLinks[2]?.href || "https://instagram.com",
    },
  });
  console.log("[seed] SiteSetting ready");

  // 3. Seed Services
  for (let i = 0; i < SERVICES.length; i++) {
    const svc = SERVICES[i];
    await prisma.service.upsert({
      where: { slug: svc.slug },
      update: {},
      create: {
        slug: svc.slug,
        code: svc.code,
        icon: "Layers",
        visualType: svc.visualType,
        universeNodeId: svc.universeNodeId,
        titleId: svc.title.id,
        titleEn: svc.title.en,
        shortDescriptionId: svc.shortDescription.id,
        shortDescriptionEn: svc.shortDescription.en,
        problemsSolved: JSON.stringify(svc.problemsSolved),
        capabilities: JSON.stringify(svc.capabilities),
        ctaLabelId: svc.ctaLabel.id,
        ctaLabelEn: svc.ctaLabel.en,
        displayOrder: i + 1,
        isActive: true,
      },
    });
  }
  console.log(`[seed] ${SERVICES.length} services ready`);

  // 4. Seed Projects (Case Studies)
  for (let i = 0; i < CASE_STUDIES.length; i++) {
    const cs = CASE_STUDIES[i];
    await prisma.project.upsert({
      where: { slug: cs.slug },
      update: {},
      create: {
        slug: cs.slug,
        code: cs.code,
        titleId: cs.title.id,
        titleEn: cs.title.en,
        industryId: cs.industry.id,
        industryEn: cs.industry.en,
        engagementTypeId: cs.engagementType.id,
        engagementTypeEn: cs.engagementType.en,
        overviewId: cs.overview.id,
        overviewEn: cs.overview.en,
        challengeId: cs.challenge.id,
        challengeEn: cs.challenge.en,
        solutionApproachId: cs.solutionApproach.id,
        solutionApproachEn: cs.solutionApproach.en,
        techStack: JSON.stringify(cs.techStack),
        implementationProcess: JSON.stringify(cs.implementationProcess),
        expectedOutcomes: JSON.stringify(cs.expectedOutcomes),
        architectureHighlights: JSON.stringify(cs.architectureHighlights),
        visualAccent: cs.visualAccent,
        status: "PUBLISHED",
        isSampleTemplate: cs.isSampleTemplate,
        seoTitle: cs.title.en,
        seoDescription: cs.overview.en,
        displayOrder: i + 1,
        publishedAt: new Date(),
      },
    });
  }
  console.log(`[seed] ${CASE_STUDIES.length} projects ready`);

  // 5. Seed Insights (Engineering Journal)
  for (let i = 0; i < JOURNAL_ARTICLES.length; i++) {
    const art = JOURNAL_ARTICLES[i];
    await prisma.insight.upsert({
      where: { slug: art.slug },
      update: {},
      create: {
        slug: art.slug,
        code: art.code,
        categoryId: art.category.id,
        categoryEn: art.category.en,
        titleId: art.title.id,
        titleEn: art.title.en,
        subtitleId: art.subtitle.id,
        subtitleEn: art.subtitle.en,
        contentHtml: journalSectionsToHtml(art.sections, "id"),
        contentEnHtml: journalSectionsToHtml(art.sections, "en"),
        authorName: art.authorRole.en,
        authorRole: art.authorRole.en,
        tags: JSON.stringify(art.tags),
        keyTakeaways: JSON.stringify(art.keyTakeaways),
        readingTimeMinutes: art.readingTimeMinutes,
        status: "PUBLISHED",
        seoTitle: art.title.en,
        seoDescription: art.subtitle.en,
        publishedAt: new Date(Date.now() - i * 86400000),
      },
    });
  }
  console.log(`[seed] ${JOURNAL_ARTICLES.length} insights ready`);
}

main()
  .catch((err) => {
    console.error("[seed] Error:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
