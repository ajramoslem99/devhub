import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { cache, Suspense } from "react";

import { ItemList } from "@/components/dashboard/item-list";
import { getCollectionDetails, getDemoCollectionOwnerId } from "@/lib/db/collections";
import { collections, items } from "@/lib/mock-data";

export function generateStaticParams() {
  return collections.map(({ id }) => ({ id }));
}

const getDemoCollection = cache(async (id: string) => {
  await connection();
  const ownerId = getDemoCollectionOwnerId();
  return ownerId ? getCollectionDetails(ownerId, id) : null;
});

export async function generateMetadata({ params }: PageProps<"/collections/[id]">): Promise<Metadata> {
  const { id } = await params;
  const collection = collections.find((entry) => entry.id === id) ?? await getDemoCollection(id);
  if (!collection) return {};
  return { title: `${collection.name} | DevHub`, description: collection.description };
}

async function CollectionContent({ params }: Pick<PageProps<"/collections/[id]">, "params">) {
  // Next's partial prerender can pass an encoded segment to the page body.
  const id = decodeURIComponent((await params).id);
  const mockCollection = collections.find((entry) => entry.id === id);
  if (mockCollection) {
    return (
      <ItemList
        title={mockCollection.name}
        description={mockCollection.description}
        items={items.filter((item) => item.collectionIds.includes(mockCollection.id))}
      />
    );
  }

  const collection = await getDemoCollection(id);
  if (!collection) notFound();

  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">{collection.name}</h1>
      {collection.description && <p className="mt-1 text-sm text-muted-foreground">{collection.description}</p>}
    </>
  );
}

export default function CollectionPage({ params }: PageProps<"/collections/[id]">) {
  return (
    <Suspense fallback={<p role="status" className="text-sm text-muted-foreground">Loading collection…</p>}>
      <CollectionContent params={params} />
    </Suspense>
  );
}
