import "dotenv/config";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const CLIENTS = [
  {
    companyName: "Midtown Hotels Indonesia",
    logoUrl: "/images/clients/midtown-hotels.png",
    websiteUrl: "https://www.midtown.id",
    displayOrder: 1,
    isVisible: true,
  },
  {
    companyName: "BGTech Indonesia",
    logoUrl: "/images/clients/bgtech-indonesia.jpg",
    websiteUrl: "https://bgtech.id",
    displayOrder: 2,
    isVisible: true,
  },
  {
    companyName: "RS Mata Undaan",
    logoUrl: "/images/clients/rs-mata-undaan.png",
    websiteUrl: "https://rsmataundaan.co.id",
    displayOrder: 3,
    isVisible: true,
  },
  {
    companyName: "Mulia Perkakas",
    logoUrl: "/images/clients/mulia-perkakas.png",
    websiteUrl: "https://muliaperkakas.com/",
    displayOrder: 4,
    isVisible: true,
  },
];

async function main() {
  for (const item of CLIENTS) {
    const existing = await prisma.clientPartner.findFirst({
      where: { companyName: item.companyName },
    });

    if (existing) {
      await prisma.clientPartner.update({
        where: { id: existing.id },
        data: {
          logoUrl: item.logoUrl,
          websiteUrl: item.websiteUrl,
          displayOrder: item.displayOrder,
          isVisible: item.isVisible,
        },
      });
      console.log(`Updated client: ${item.companyName}`);
    } else {
      await prisma.clientPartner.create({
        data: item,
      });
      console.log(`Created client: ${item.companyName}`);
    }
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
