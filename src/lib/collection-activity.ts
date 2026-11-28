import { collections, items } from "./mock-data";

export const collectionActivity = collections.map((collection) => {
  const collectionItems = items.filter((item) => item.collectionIds.includes(collection.id));
  const lastUpdated = collectionItems.reduce(
    (latest, item) => Math.max(latest, Date.parse(item.updatedAt)),
    0,
  );

  return { ...collection, items: collectionItems, lastUpdated };
});

export const collectionsByActivity = [...collectionActivity].sort(
  (first, second) => second.lastUpdated - first.lastUpdated,
);
