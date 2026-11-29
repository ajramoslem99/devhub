import { Code, File, Image, Link, Sparkles, StickyNote, Terminal } from "lucide-react";

import type { Item } from "@/lib/mock-data";

export const itemTypeIcons = { Code, File, Image, Link, Sparkles, StickyNote, Terminal };

export const itemTypeBorders = {
  snippets: "border-l-[#3b82f6]/80",
  prompts: "border-l-[#8b5cf6]/80",
  commands: "border-l-[#f97316]/80",
  notes: "border-l-[#fde047]/80",
  files: "border-l-[#6b7280]/80",
  images: "border-l-[#ec4899]/80",
  links: "border-l-[#10b981]/80",
} satisfies Record<Item["itemTypeId"], string>;

const itemTypeBordersByColor = new Map([
  ["#3b82f6", itemTypeBorders.snippets],
  ["#8b5cf6", itemTypeBorders.prompts],
  ["#f97316", itemTypeBorders.commands],
  ["#fde047", itemTypeBorders.notes],
  ["#6b7280", itemTypeBorders.files],
  ["#ec4899", itemTypeBorders.images],
  ["#10b981", itemTypeBorders.links],
]);

export function getItemTypeBorder(color: string) {
  return itemTypeBordersByColor.get(color.toLowerCase());
}

export function getItemTypeIcon(icon: string) {
  return Object.hasOwn(itemTypeIcons, icon) ? itemTypeIcons[icon as keyof typeof itemTypeIcons] : File;
}
