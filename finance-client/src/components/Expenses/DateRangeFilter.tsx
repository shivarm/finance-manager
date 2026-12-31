import { useExpenseStore } from "@/store/expenseStore";
import { CalendarDays } from "lucide-react";

export default function DateRangeFilter() {
  const { filters, setDateRange } = useExpenseStore();

  function handleStartDateChange(e: React.ChangeEvent<HTMLInputElement>) {
    const newStart = e.target.value || null;

    setDateRange(newStart, filters.endDate ?? null);
  }

  function handleEndDateChange(e: React.ChangeEvent<HTMLInputElement>) {
    const newEnd = e.target.value || null;
    setDateRange(filters.startDate ?? null, newEnd);
  }

  return (
    <div className="rounded-lg border border-slate-800 bg-slate-950/40 p-4">
      <div className="mb-3 flex items-center gap-2 text-sm font-medium text-gray-300">
        <CalendarDays className="size-4 text-purple-400" />
        Date range
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="start-date" className="text-xs font-medium text-gray-500">
            Start date
          </label>

          <input
            id="start-date"
            type="date"
            value={filters.startDate || ""}
            onChange={handleStartDateChange}
            max={new Date().toISOString().split("T")[0]}
            className="h-10 rounded-md border border-slate-700 bg-slate-950 px-3 text-sm text-gray-100 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="end-date" className="text-xs font-medium text-gray-500">
            End date
          </label>

          <input
            id="end-date"
            type="date"
            value={filters.endDate || ""}
            onChange={handleEndDateChange}
            min={filters.startDate || undefined}
            max={new Date().toISOString().split("T")[0]}
            className="h-10 rounded-md border border-slate-700 bg-slate-950 px-3 text-sm text-gray-100 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
          />
        </div>
      </div>
    </div>
  );
}
