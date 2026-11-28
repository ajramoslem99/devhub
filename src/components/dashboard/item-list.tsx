import type { Item } from "@/lib/mock-data";

interface ItemListProps {
  items: readonly Item[];
  title: string;
  description?: string;
}

export function ItemList({ items, title, description }: ItemListProps) {
  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
      {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
      {items.length === 0 ? (
        <p className="mt-5 text-sm text-muted-foreground">No items yet.</p>
      ) : (
        <ul className="mt-5 max-w-2xl divide-y overflow-hidden rounded-lg border bg-card">
          {items.map((item) => (
            <li key={item.id} className="px-4 py-3">
              <h2 className="text-sm font-medium">{item.title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
