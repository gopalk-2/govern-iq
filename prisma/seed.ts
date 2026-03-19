import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');
  
  // Create User
  const user = await prisma.user.upsert({
    where: { email: 'alex@governiq.com' },
    update: {},
    create: {
      name: 'Alex Morgan',
      email: 'alex@governiq.com',
      role: 'Chief Compliance Officer',
    },
  });

  // Create Enforcements
  const enforcements = [
    {
      company: "Megabank Corp",
      regulator: "SEC",
      penaltyAmount: 125000000,
      reason: "Recordkeeping failures (WhatsApp communications)",
      date: new Date("2025-01-12"),
      riskLevel: "Critical"
    },
    {
      company: "FinTech Sol",
      regulator: "CFPB",
      penaltyAmount: 12000000,
      reason: "Deceptive marketing practices",
      date: new Date("2025-02-03"),
      riskLevel: "High"
    },
    {
      company: "Global Insurer Ltd",
      regulator: "NYDFS",
      penaltyAmount: 5000000,
      reason: "Cybersecurity violations",
      date: new Date("2025-02-15"),
      riskLevel: "Medium"
    }
  ];

  for (const e of enforcements) {
    await prisma.enforcementAction.create({ data: e });
  }

  // Create a sample Regulation
  const reg = await prisma.regulation.create({
    data: {
      title: "Digital Operational Resilience Act (DORA)",
      summary: "EU regulation for financial sector operational resilience.",
      status: "Active",
      priority: "High",
      publishedDate: new Date("2025-01-17")
    }
  });

  console.log('Database seeded successfully.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
