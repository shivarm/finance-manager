import { useExpenseStore } from "@/store/expenseStore";
import { Search, X } from "lucide-react";
import { useEffect, useState } from "react";

export default function SearchBar() {
  const { filters, setSearchTerm } = useExpenseStore();

  const [inputValue, setInputValue] = useState(filters.searchTerm || "");

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchTerm(inputValue);
    }, 300);

    return () => clearTimeout(timer);
  }, [inputValue, setSearchTerm]);

  useEffect(() => {
    setInputValue(filters.searchTerm || "");
  }, [filters.searchTerm]);

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor="search" className="text-xs font-semibold uppercase tracking-wider text-gray-500">
        Search expenses
      </label>

      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-gray-500" />

        <input
          id="search"
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Search by description, category, or amount..."
          className="h-11 w-full rounded-md border border-slate-700 bg-slate-950 pl-10 pr-10 text-sm text-gray-100 outline-none transition placeholder:text-gray-600 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
        />

        {inputValue && (
          <button
            type="button"
            onClick={() => setInputValue("")}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded p-1 text-gray-500 transition hover:bg-slate-800 hover:text-gray-200"
          >
            <X className="size-4" />
          </button>
        )}
      </div>
    </div>
  );
}
