import "server-only";

import { Prisma } from "@/generated/prisma/client";
import { getPrisma } from "@/lib/prisma";

const itemTypeSelect = { id: true, name: true, icon: true, color: true } as const;

type CollectionItemType = { id: string; name: string; icon: string; color: string };

export interface RecentCollection {
  id: string;
  name: string;
  description: string | null;
  isFavorite: boolean;
  itemCount: number;
  itemTypes: CollectionItemType[];
  accentColor: string | undefined;
}

export function getDemoCollectionOwnerId() {
  const demoEnabled = process.env.DEVHUB_DEMO_COLLECTIONS ?? String(process.env.NODE_ENV === "development");
  return demoEnabled === "true" ? "demo:user" : null;
}

export async function getRecentCollections(ownerId: string): Promise<RecentCollection[]> {
  const collections = await getPrisma().collection.findMany({
    where: { ownerId },
    orderBy: [{ updatedAt: "desc" }, { id: "asc" }],
    take: 6,
    select: {
      id: true,
      name: true,
      description: true,
      isFavorite: true,
      defaultType: { select: { color: true } },
      items: { select: { item: { select: { itemType: { select: itemTypeSelect } } } } },
    },
  });

  return collections.map(({ items, defaultType, ...collection }) => {
    const typesById = new Map<string, { type: CollectionItemType; count: number }>();
    for (const { item: { itemType } } of items) {
      const entry = typesById.get(itemType.id);
      if (entry) {
        entry.count += 1;
      } else {
        typesById.set(itemType.id, { type: itemType, count: 1 });
      }
    }

    const rankedTypes = [...typesById.values()].sort(
      (first, second) => second.count - first.count || first.type.name.localeCompare(second.type.name),
    );
    const [mostCommon, runnerUp] = rankedTypes;
    const accentColor = mostCommon
      ? (mostCommon.count === runnerUp?.count ? undefined : mostCommon.type.color)
      : defaultType?.color;

    return {
      ...collection,
      itemCount: items.length,
      itemTypes: rankedTypes.map(({ type }) => type),
      accentColor,
    };
  });
}

export async function getCollectionStats(ownerId: string) {
  const counts = await getPrisma().collection.groupBy({
    by: ["isFavorite"],
    where: { ownerId },
    _count: { _all: true },
  });

  return {
    total: counts.reduce((sum, entry) => sum + entry._count._all, 0),
    favorites: counts.find((entry) => entry.isFavorite)?._count._all ?? 0,
  };
}

export async function getDashboardCollections(ownerId: string) {
  async function read() {
    const stats = await getCollectionStats(ownerId);
    const recent = await getRecentCollections(ownerId);
    return { stats, recent };
  }

  try {
    return await read();
  } catch (error) {
    if (!(error instanceof Prisma.PrismaClientKnownRequestError) ||
        (error.code !== "ETIMEDOUT" && error.code !== "P1008")) {
      throw error;
    }
    return read();
  }
}

export function getCollectionDetails(ownerId: string, id: string) {
  return getPrisma().collection.findUnique({
    where: { ownerId_id: { ownerId, id } },
    select: { name: true, description: true },
  });
}
