import { PrismaPg } from "@prisma/adapter-pg";

import { PrismaClient } from "../src/generated/prisma/client";
import { PayloadKind } from "../src/generated/prisma/enums";

const SYSTEM_TYPES = [
  { slug: "snippets", name: "Snippet", icon: "Code", color: "#3b82f6", payloadKind: PayloadKind.TEXT },
  { slug: "prompts", name: "Prompt", icon: "Sparkles", color: "#8b5cf6", payloadKind: PayloadKind.TEXT },
  { slug: "commands", name: "Command", icon: "Terminal", color: "#f97316", payloadKind: PayloadKind.TEXT },
  { slug: "notes", name: "Note", icon: "StickyNote", color: "#fde047", payloadKind: PayloadKind.TEXT },
  { slug: "files", name: "File", icon: "File", color: "#6b7280", payloadKind: PayloadKind.FILE },
  { slug: "images", name: "Image", icon: "Image", color: "#ec4899", payloadKind: PayloadKind.FILE },
  { slug: "links", name: "Link", icon: "Link", color: "#10b981", payloadKind: PayloadKind.URL },
];

const connectionString = process.env.DIRECT_URL;
if (!connectionString) {
  throw new Error("Set DIRECT_URL to the direct database connection before seeding.");
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString, connectionTimeoutMillis: 15_000 }),
  transactionOptions: { maxWait: 20_000, timeout: 30_000 },
});

try {
  await prisma.$transaction(SYSTEM_TYPES.map((type) => {
    const id = `system:${type.slug}`;

    return prisma.itemType.upsert({
      where: { id },
      create: { id, ...type },
      update: type,
    });
  }));
} finally {
  await prisma.$disconnect();
}
