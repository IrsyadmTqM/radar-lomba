import type { Category } from "@/lib/types";
import { IconBriefcase, IconCode, IconDoc, IconPalette } from "./Icons";

// One look per category so the competition list is easy to scan.
export const CATEGORY_THEME: Record<Category, { Icon: typeof IconCode; card: string; tile: string; icon: string; tag: string; dark: boolean }> = {
  Tech: { Icon: IconCode, card: "bg-card text-ink", tile: "bg-ink", icon: "#CEEC68", tag: "bg-paper", dark: false },
  Business: { Icon: IconBriefcase, card: "bg-card text-ink", tile: "bg-lime", icon: "#1E1E1E", tag: "bg-paper", dark: false },
  Design: { Icon: IconPalette, card: "bg-card text-ink", tile: "bg-sand", icon: "#1E1E1E", tag: "bg-paper", dark: false },
  Essay: { Icon: IconDoc, card: "bg-card text-ink", tile: "bg-paper border-[1.5px] border-ink box-border", icon: "#1E1E1E", tag: "bg-paper", dark: false },
};

export function CategoryTile({ category }: { category: Category }) {
  const { Icon, tile, icon } = CATEGORY_THEME[category] ?? CATEGORY_THEME.Tech;
  return (
    <span aria-hidden className={`w-11 h-11 rounded-[14px] flex items-center justify-center shrink-0 ${tile}`}>
      <Icon size={20} color={icon} />
    </span>
  );
}
