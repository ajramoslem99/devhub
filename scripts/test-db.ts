import { setTimeout as delay } from "node:timers/promises";

import { PrismaPg } from "@prisma/adapter-pg";
import { config } from "dotenv";

import { Prisma, PrismaClient } from "../src/generated/prisma/client";

config({ path: [".env.local", ".env"], quiet: true });

const DEMO_EMAIL = "demo@devstash.io";

function isDatabaseTimeout(error: unknown) {
  return (
    error instanceof Prisma.PrismaClientKnownRequestError &&
    (error.code === "ETIMEDOUT" || error.code === "P1008")
  );
}

async function retryOnTimeout<T>(query: () => PromiseLike<T>): Promise<T> {
  try {
    return await query();
  } catch (error) {
    if (!isDatabaseTimeout(error)) throw error;

    console.warn("The database request timed out. Retrying once.");
    await delay(1_000);
    return query();
  }
}

async function showDemoData(prisma: PrismaClient) {
  const demoUser = await retryOnTimeout(() => prisma.user.findUnique({
    where: { email: DEMO_EMAIL },
    select: {
      name: true,
      emailVerified: true,
      _count: { select: { items: true } },
      collections: {
        orderBy: [{ name: "asc" }, { id: "asc" }],
        select: {
          name: true,
          description: true,
          items: {
            orderBy: [{ item: { title: "asc" } }, { itemId: "asc" }],
            select: {
              item: {
                select: {
                  title: true,
                  content: true,
                  url: true,
                  language: true,
                  itemType: { select: { name: true } },
                },
              },
            },
          },
        },
      },
    },
  }));

  if (!demoUser) {
    console.error(`Demo user ${DEMO_EMAIL} was not found. Run npx prisma db seed -- --demo for this development database.`);
    process.exitCode = 1;
    return;
  }

  console.log(`\n${demoUser.name ?? "Demo user"} (${DEMO_EMAIL})`);
  console.log(`Email verified: ${demoUser.emailVerified ? "yes" : "no"}`);
  console.log(`Collections: ${demoUser.collections.length} | Items: ${demoUser._count.items}`);
  for (const collection of demoUser.collections) {
    console.log(`\n${collection.name} (${collection.items.length} items)`);
    if (collection.description) console.log(collection.description);

    for (const { item } of collection.items) {
      const type = item.language ? `${item.itemType.name}, ${item.language}` : item.itemType.name;
      console.log(`\n- ${item.title} [${type}]`);
      const payload = item.url ?? item.content;
      if (payload) console.log(payload.replace(/^/gm, "  "));
    }
  }
}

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
    const itemTypes = await retryOnTimeout(() => prisma.itemType.findMany({
      where: { ownerId: null },
      select: { name: true },
      orderBy: { name: "asc" },
    }));

    console.log("Connected to PostgreSQL and queried the ItemType table.");
    console.log(`Found ${itemTypes.length} system item types.`);
    for (const { name } of itemTypes) {
      console.log(`- ${name}`);
    }

    await showDemoData(prisma);
  } catch (error) {
    const code = error instanceof Prisma.PrismaClientKnownRequestError ? ` (${error.code})` : "";
    if (isDatabaseTimeout(error)) {
      console.error(`Database check timed out${code} after retrying. Check network access to the PostgreSQL host in DATABASE_URL.`);
    } else {
      console.error(`Database check failed${code}. Check DATABASE_URL and the applied migrations.`);
    }
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
}

await testDatabase();
