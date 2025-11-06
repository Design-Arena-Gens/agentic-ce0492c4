"use client";

import type { ProjectCategory } from "@/data/projects";

type CategoryFilterProps = {
  categories: ProjectCategory[];
  value: ProjectCategory | "All";
  onChange: (category: ProjectCategory | "All") => void;
};

const ALL = "All";

export function CategoryFilter({
  categories,
  value,
  onChange,
}: CategoryFilterProps) {
  const options: (ProjectCategory | "All")[] = [ALL, ...categories];

  return (
    <div
      role="radiogroup"
      aria-label="Filter projects by category"
      className="flex flex-wrap gap-3"
    >
      {options.map((category) => {
        const isActive = value === category;
        return (
          <button
            key={category}
            type="button"
            role="radio"
            aria-checked={isActive}
            onClick={() => onChange(category)}
            className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent)] focus-visible:ring-offset-2 ${
              isActive
                ? "border-[color:var(--accent)] bg-[color:var(--accent)] text-white shadow-lg shadow-[color:var(--accent)]/20"
                : "border-neutral-300 bg-white text-neutral-500 hover:border-neutral-400 hover:text-neutral-900"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
