import type { Category } from "@/lib/types";
import { IconBriefcase, IconCode, IconDoc, IconPalette } from "./Icons";

// One look per category so the competition list is easy to scan.
const LOOK: Record<Category, { Icon: typeof IconCode; cls: string; color: string }> = {
  Tech: { Icon: IconCode, cls: "bg-ink", color: "#CEEC68" },
  Business: { Icon: IconBriefcase, cls: "bg-lime", color: "#1E1E1E" },
  Design: { Icon: IconPalette, cls: "bg-sand", color: "#1E1E1E" },
  Essay: { Icon: IconDoc, cls: "bg-paper border-[1.5px] border-ink", color: "#1E1E1E" },
};

export function CategoryTile({ category }: { category: Category }) {
  const { Icon, cls, color } = LOOK[category] ?? LOOK.Tech;
  return (
    <span aria-hidden className={`w-11 h-11 rounded-[14px] flex items-center justify-center shrink-0 self-start box-border ${cls}`}>
      <Icon size={20} color={color} />
    </span>
  );
}
