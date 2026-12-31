import { useExpenseStore } from "@/store/expenseStore";
import { ExpenseCategory } from "@/types/index.types";
import { getCategoryConfig } from "@/utils/category";
import { ChevronDown, Filter, RotateCcw, SlidersHorizontal } from "lucide-react";
import { useState } from "react";
import DateRangeFilter from "./DateRangeFilter";
import AmountRangeFilter from "./AmountRangeFilter";
import FilterChips from "./FilterChips";
import SearchBar from "./SearchBar";

export default function ExpenseFilters() {
  const { filters, setCategory, setSort, clearFilters } = useExpenseStore();
  const hasDateRange = !!filters.startDate || !!filters.endDate;
  const hasAmountRange =
    (filters.minAmount !== null && filters.minAmount !== undefined) ||
    (filters.maxAmount !== null && filters.maxAmount !== undefined);
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(hasDateRange || hasAmountRange);

  function handleCategoryChange(e: React.ChangeEvent<HTMLSelectElement>) {
    setCategory(e.target.value);
  }

  function handleSortChange(e: React.ChangeEvent<HTMLSelectElement>) {
    setSort(e.target.value);
  }

  const activeFiltersCount = [
    filters.category !== "all",
    filters.sort !== "-date",
    !!filters.searchTerm,
    hasDateRange,
    hasAmountRange,
  ].filter(Boolean).length;

  return (
    <section className="overflow-hidden rounded-lg border border-slate-800 bg-slate-900/70 shadow-xl shadow-black/10">
      <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex size-8 items-center justify-center rounded-md border border-purple-800/60 bg-purple-950/60 text-purple-300">
            <Filter className="size-4" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-100">Filter expenses</h3>
            <p className="text-xs text-gray-500">Refine the expenses shown below</p>
          </div>

          {activeFiltersCount > 0 && (
            <span className="rounded-full bg-purple-500/15 px-2.5 py-1 text-xs font-semibold text-purple-300">
              {activeFiltersCount}
            </span>
          )}
        </div>

        {activeFiltersCount > 0 && (
          <button
            onClick={clearFilters}
            className="flex items-center gap-2 rounded-md border border-slate-700 px-3 py-2 text-sm font-medium text-gray-300 transition hover:border-slate-600 hover:bg-slate-800 hover:text-white"
          >
            <RotateCcw className="size-4" />
            Reset
          </button>
        )}
      </div>

      <div className="flex flex-col gap-3 p-4">
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,2fr)_minmax(180px,.8fr)_minmax(180px,.8fr)]">
          <SearchBar />

          <div className="flex flex-col gap-2">
            <label htmlFor="category-filter" className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Category
            </label>

            <select
              id="category-filter"
              value={filters.category || "all"}
              onChange={handleCategoryChange}
              className="h-11 cursor-pointer rounded-md border border-slate-700 bg-slate-950 px-3.5 text-sm text-gray-100 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
            >
              <option value="all">All categories</option>

              {Object.values(ExpenseCategory).map((category) => {
                const config = getCategoryConfig(category);

                return (
                  <option key={category} value={category}>
                    {config.emoji} {config.label}
                  </option>
                );
              })}
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="sort-filter" className="text-xs font-semibold uppercase tracking-wider text-gray-500">
              Sort by
            </label>

            <select
              id="sort-filter"
              value={filters.sort || "-date"}
              onChange={handleSortChange}
              className="h-11 cursor-pointer rounded-md border border-slate-700 bg-slate-950 px-3.5 text-sm text-gray-100 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
            >
              <option value="-date">Date · newest first</option>
              <option value="date">Date · oldest first</option>
              <option value="-amount">Amount · high to low</option>
              <option value="amount">Amount · low to high</option>
            </select>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-3">
          <button
            type="button"
            onClick={() => setIsAdvancedOpen((open) => !open)}
            aria-expanded={isAdvancedOpen}
            className="flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left transition hover:bg-slate-800/60"
          >
            <span className="flex items-center gap-2 text-sm font-medium text-gray-300">
              <SlidersHorizontal className="size-4 text-purple-400" />
              Advanced filters
              {(hasDateRange || hasAmountRange) && (
                <span className="rounded-full bg-purple-500/15 px-2 py-0.5 text-xs text-purple-300">Active</span>
              )}
            </span>
            <ChevronDown
              className={`size-4 text-gray-500 transition-transform ${isAdvancedOpen ? "rotate-180" : ""}`}
            />
          </button>

          {isAdvancedOpen && (
            <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-2">
              <DateRangeFilter />
              <AmountRangeFilter />
            </div>
          )}
        </div>

        <FilterChips />
      </div>
    </section>
  );
}
