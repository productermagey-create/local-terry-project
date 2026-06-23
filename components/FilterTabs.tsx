"use client";

import { categories } from "@/data/projects";

interface FilterTabsProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function FilterTabs({
  activeCategory,
  onCategoryChange,
}: FilterTabsProps) {
  return (
    <div className="flex flex-wrap gap-4">
      {categories.map((cat) => (
        <button
          key={cat.key}
          onClick={() => onCategoryChange(cat.key)}
          className={`text-xs uppercase tracking-wider pb-1 border-b-2 transition-colors duration-200 ${
            activeCategory === cat.key
              ? "text-foreground border-foreground"
              : "text-muted border-transparent hover:text-foreground"
          }`}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}
