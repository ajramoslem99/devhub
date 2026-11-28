import { PrismaPg } from "@prisma/adapter-pg";
import { config } from "dotenv";

import { Prisma, PrismaClient } from "../src/generated/prisma/client";

config({ path: [".env.local", ".env"], quiet: true });

async function testDatabase() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    console.error("Set DATABASE_URL in .env.local or .env before testing the database.");
    process.exitCode = 1;
    return;
  }

  const adapter = new PrismaPg({ connectionString, connectionTimeoutMillis: 10_000 });
  const prisma = new PrismaClient({ adapter });

  try {
    const itemTypes = await prisma.itemType.findMany({
      where: { ownerId: null },
      select: { name: true },
      orderBy: { name: "asc" },
    });

    console.log("Connected to PostgreSQL and queried the ItemType table.");
    console.log(`Found ${itemTypes.length} system item types.`);
    for (const { name } of itemTypes) {
      console.log(`- ${name}`);
    }
  } catch (error) {
    const code = error instanceof Prisma.PrismaClientKnownRequestError ? ` (${error.code})` : "";
    console.error(`Database check failed${code}. Check DATABASE_URL and the applied migrations.`);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
}

await testDatabase();
