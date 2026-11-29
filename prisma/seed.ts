import { parseArgs } from "node:util";

import { PrismaPg } from "@prisma/adapter-pg";
import bcrypt from "bcryptjs";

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

type DemoItem = {
  slug: string;
  title: string;
} & (
  | { type: "snippets"; content: string; language: string }
  | { type: "prompts" | "commands"; content: string }
  | { type: "links"; url: string }
);

const DEMO_USER = { id: "demo:user", email: "demo@devstash.io", name: "Demo User" };

const DEMO_COLLECTIONS: {
  slug: string;
  name: string;
  description: string;
  items: DemoItem[];
}[] = [
  {
    slug: "react-patterns",
    name: "React Patterns",
    description: "Reusable React patterns and hooks",
    items: [
      {
        slug: "use-debounce",
        title: "Debounce a changing value",
        type: "snippets",
        language: "typescript",
        content: `import { useEffect, useState } from "react";

export function useDebounce<T>(value: T, delayMs = 300): T {
  const [debounced, setDebounced] = useState(() => value);

  useEffect(() => {
    const timeout = setTimeout(() => setDebounced(() => value), delayMs);
    return () => clearTimeout(timeout);
  }, [value, delayMs]);

  return debounced;
}`,
      },
      {
        slug: "required-context",
        title: "Read a required React context",
        type: "snippets",
        language: "typescript",
        content: `import { createContext, useContext } from "react";

export const ThemeContext = createContext<"light" | "dark" | null>(null);

export function useTheme() {
  const theme = useContext(ThemeContext);
  if (theme === null) {
    throw new Error("Wrap the component in a ThemeContext provider.");
  }
  return theme;
}`,
      },
      {
        slug: "toggle-selection",
        title: "Toggle an ID in a selection",
        type: "snippets",
        language: "typescript",
        content: `export function toggleSelection(ids: readonly string[], id: string): string[] {
  return ids.includes(id)
    ? ids.filter((selectedId) => selectedId !== id)
    : [...ids, id];
}`,
      },
    ],
  },
  {
    slug: "ai-workflows",
    name: "AI Workflows",
    description: "AI prompts and workflow automations",
    items: [
      {
        slug: "review-a-diff",
        title: "Review a pull request diff",
        type: "prompts",
        content: "Review this diff for correctness, regressions, and missing checks. For each finding, give the file and line, a concrete failure scenario, and the smallest reliable fix.",
      },
      {
        slug: "draft-a-runbook",
        title: "Draft a feature runbook",
        type: "prompts",
        content: "Use the provided code and configuration to document setup, required environment variable names, verification commands, and common failure modes. Mark steps that need confirmation.",
      },
      {
        slug: "plan-a-refactor",
        title: "Plan a behavior-preserving refactor",
        type: "prompts",
        content: "Identify the entry points and behavior callers rely on. Propose small refactor steps and pair each step with a check that would catch a regression.",
      },
    ],
  },
  {
    slug: "devops",
    name: "DevOps",
    description: "Infrastructure and deployment resources",
    items: [
      {
        slug: "postgres-compose-service",
        title: "PostgreSQL service with a Compose health check",
        type: "snippets",
        language: "yaml",
        content: `services:
  db:
    image: postgres:17
    environment:
      POSTGRES_USER: app
      POSTGRES_DB: app
      POSTGRES_PASSWORD: \${POSTGRES_PASSWORD:?Set POSTGRES_PASSWORD}
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U app -d app"]
      interval: 5s
      timeout: 5s
      retries: 10`,
      },
      {
        slug: "deploy-with-compose",
        title: "Deploy updated Compose images",
        type: "commands",
        content: "docker compose pull && docker compose up -d --wait",
      },
      { slug: "docker-compose-docs", title: "Docker Compose documentation", type: "links", url: "https://docs.docker.com/compose/" },
      { slug: "github-actions-docs", title: "GitHub Actions documentation", type: "links", url: "https://docs.github.com/en/actions" },
    ],
  },
  {
    slug: "terminal-commands",
    name: "Terminal Commands",
    description: "Useful shell commands for everyday development",
    items: [
      { slug: "git-branch-history", title: "Show recent Git branch history", type: "commands", content: "git log --oneline --graph --decorate -12" },
      { slug: "compose-status", title: "Check Compose service status", type: "commands", content: "docker compose ps" },
      { slug: "top-processes", title: "List the busiest Linux processes", type: "commands", content: "ps -eo pid,comm,%cpu --sort=-%cpu | head -n 11" },
      { slug: "npm-outdated", title: "Check for outdated npm dependencies", type: "commands", content: "npm outdated" },
    ],
  },
  {
    slug: "design-resources",
    name: "Design Resources",
    description: "UI/UX resources and references",
    items: [
      { slug: "tailwind-docs", title: "Tailwind CSS documentation", type: "links", url: "https://tailwindcss.com/docs" },
      { slug: "shadcn-ui", title: "shadcn/ui components", type: "links", url: "https://ui.shadcn.com/" },
      { slug: "material-design", title: "Material Design 3", type: "links", url: "https://m3.material.io/" },
      { slug: "lucide-icons", title: "Lucide icon library", type: "links", url: "https://lucide.dev/icons/" },
    ],
  },
];

const { values: { demo } } = parseArgs({ options: { demo: { type: "boolean" } } });
const connectionString = process.env.DIRECT_URL;
if (!connectionString) {
  throw new Error("Set DIRECT_URL to the direct database connection before seeding.");
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString, connectionTimeoutMillis: 15_000 }),
  transactionOptions: { maxWait: 20_000, timeout: 30_000 },
});

async function seedDemo() {
  const ownerId = DEMO_USER.id;
  const passwordHash = await bcrypt.hash("12345678", 12);
  const collections = DEMO_COLLECTIONS.map(({ slug, name, description }) => ({
    id: `demo:collection:${slug}`,
    ownerId,
    name,
    description,
  }));
  const entries = DEMO_COLLECTIONS.flatMap((collection) =>
    collection.items.map(({ slug, type, ...item }) => ({
      item: { id: `demo:item:${slug}`, ownerId, itemTypeId: `system:${type}`, ...item },
      collectionId: `demo:collection:${collection.slug}`,
    })),
  );

  await prisma.$transaction(async (transaction) => {
    await transaction.user.createMany({
      data: { ...DEMO_USER, passwordHash, emailVerified: new Date() },
      skipDuplicates: true,
    });
    await transaction.user.findUniqueOrThrow({
      where: { id: ownerId, email: DEMO_USER.email },
      select: { id: true },
    });
    await transaction.collection.createMany({ data: collections, skipDuplicates: true });
    await transaction.item.createMany({ data: entries.map(({ item }) => item), skipDuplicates: true });
    await transaction.itemCollection.createMany({
      data: entries.map(({ item, collectionId }) => ({ ownerId, itemId: item.id, collectionId })),
      skipDuplicates: true,
    });
  });

  console.log(`Demo data is ready for ${DEMO_USER.email} (${collections.length} collections, ${entries.length} items).`);
}

try {
  await prisma.$transaction(SYSTEM_TYPES.map((type) => {
    const id = `system:${type.slug}`;

    return prisma.itemType.upsert({
      where: { id },
      create: { id, ...type },
      update: type,
    });
  }));
  if (demo) await seedDemo();
} finally {
  await prisma.$disconnect();
}
