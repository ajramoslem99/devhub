import "server-only";

import { PrismaPg } from "@prisma/adapter-pg";

import { PrismaClient } from "@/generated/prisma/client";

const prismaGlobal = globalThis as typeof globalThis & { devhubPrisma?: PrismaClient };

export function getPrisma() {
  if (!prismaGlobal.devhubPrisma) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
      throw new Error("Set DATABASE_URL to the pooled database connection before querying Prisma.");
    }

    const adapter = new PrismaPg({ connectionString, connectionTimeoutMillis: 10_000 });
    prismaGlobal.devhubPrisma = new PrismaClient({ adapter });
  }

  return prismaGlobal.devhubPrisma;
}
