import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ItemList } from "@/components/dashboard/item-list";
import { collections, items } from "@/lib/mock-data";

export const ensureStatic = "navigation";

export function generateStaticParams() {
  return collections.map(({ id }) => ({ id }));
}

function getCollection(id: string) {
  const collection = collections.find((entry) => entry.id === id);
  if (!collection) notFound();
  return collection;
}

export async function generateMetadata({ params }: PageProps<"/collections/[id]">): Promise<Metadata> {
  const collection = getCollection((await params).id);
  return { title: `${collection.name} | DevHub`, description: collection.description };
}

export default async function CollectionPage({ params }: PageProps<"/collections/[id]">) {
  const collection = getCollection((await params).id);
  return (
    <ItemList
      title={collection.name}
      description={collection.description}
      items={items.filter((item) => item.collectionIds.includes(collection.id))}
    />
  );
}
