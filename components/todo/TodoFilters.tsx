import type { FilterType } from "@/types/todo.types";
import { FILTER_OPTIONS } from "@/lib/constants";

interface TodoFiltersProps {
  readonly currentFilter: FilterType;
  readonly onFilterChange: (filter: FilterType) => void;
}

/** Segmented control to switch between all, active, and completed todo filters. */
export function TodoFilters({
  currentFilter,
  onFilterChange,
}: TodoFiltersProps): React.JSX.Element {
  return (
    <div
      role="group"
      aria-label="Filter todos"
      className="inline-flex items-center rounded-full border border-zinc-800 bg-zinc-950/70 p-1 mb-6"
    >
      {FILTER_OPTIONS.map((filter) => {
        const isActive = filter === currentFilter;
        return (
          <button
            key={filter}
            onClick={() => onFilterChange(filter)}
            aria-pressed={isActive}
            aria-label={`Show ${filter} todos`}
            className={[
              "rounded-full px-4 py-2 text-sm font-medium capitalize",
              "transition-all duration-200",
              isActive
                ? "bg-blue-600 text-white"
                : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800",
            ].join(" ")}
          >
            {filter}
          </button>
        );
      })}
    </div>
  );
}
