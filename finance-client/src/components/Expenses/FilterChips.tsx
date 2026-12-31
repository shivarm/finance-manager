import { useExpenseStore } from "@/store/expenseStore";
import { X } from "lucide-react";

export default function FilterChips() {
  const { filters, removeFilter } = useExpenseStore();

  const activeFilters: { type: string; label: string }[] = [];

  if (filters.category && filters.category !== "all") {
    activeFilters.push({
      type: "category",
      label: `Category: ${filters.category}`,
    });
  }

  if (filters.sort && filters.sort !== "-date") {
    const sortLabels: { [key: string]: string } = {
      "-date": "Date (Newest First)",
      date: "Date (Oldest First)",
      "-amount": "Amount (High to Low)",
      amount: "Amount (Low to High)",
    };

    activeFilters.push({
      type: "sort",
      label: `Sort: ${sortLabels[filters.sort] || filters.sort}`,
    });
  }

  if (filters.searchTerm) {
    activeFilters.push({
      type: "search",
      label: `Search: "${filters.searchTerm}"`,
    });
  }

  if (filters.startDate || filters.endDate) {
    const start = filters.startDate || "Any";
    const end = filters.endDate || "Any";

    activeFilters.push({
      type: "dateRange",
      label: `Date: ${start} to ${end}`,
    });
  }

  if (
    (filters.minAmount !== null && filters.minAmount !== undefined) ||
    (filters.maxAmount !== null && filters.maxAmount !== undefined)
  ) {
    const min = filters.minAmount ?? "Any";
    const max = filters.maxAmount ?? "Any";

    activeFilters.push({
      type: "amountRange",
      label: `Amount: ${min} to ${max}`,
    });
  }

  if (activeFilters.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2 border-t border-slate-800 pt-4">
      <span className="mr-1 text-xs font-medium uppercase tracking-wider text-gray-600">Active</span>
      {activeFilters.map((filter) => (
        <div
          key={filter.type}
          className="flex items-center gap-2 rounded-full border border-purple-800/60 bg-purple-500/10 px-3 py-1.5 text-xs text-purple-300"
        >
          <span>{filter.label}</span>
          <button
            onClick={() => removeFilter(filter.type)}
            aria-label={`Remove ${filter.label}`}
            className="rounded-full p-0.5 transition hover:bg-purple-400/20 hover:text-purple-100"
          >
            <X className="size-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
}
