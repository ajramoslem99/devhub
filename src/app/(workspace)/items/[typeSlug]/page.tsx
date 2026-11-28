import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ItemList } from "@/components/dashboard/item-list";
import { items, itemTypes } from "@/lib/mock-data";

export const ensureStatic = "navigation";

export function generateStaticParams() {
  return itemTypes.map(({ id }) => ({ typeSlug: id }));
}

function getItemType(typeSlug: string) {
  const type = itemTypes.find(({ id }) => id === typeSlug);
  if (!type) notFound();
  return type;
}

export async function generateMetadata({ params }: PageProps<"/items/[typeSlug]">): Promise<Metadata> {
  const type = getItemType((await params).typeSlug);
  return { title: `${type.name} | DevHub` };
}

export default async function ItemTypePage({ params }: PageProps<"/items/[typeSlug]">) {
  const type = getItemType((await params).typeSlug);
  return <ItemList title={type.name} items={items.filter((item) => item.itemTypeId === type.id)} />;
}
