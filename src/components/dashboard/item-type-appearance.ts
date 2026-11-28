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
