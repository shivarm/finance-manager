import { useExpenseStore } from "@/store/expenseStore";
import { DollarSign } from "lucide-react";

export default function AmountRangeFilter() {
  const { filters, setAmountRange } = useExpenseStore();

  function handleMinChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;
    const newMin = value === "" ? null : parseFloat(value);
    setAmountRange(newMin, filters.maxAmount ?? null);
  }

  function handleMaxChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;
    const newMax = value === "" ? null : parseFloat(value);
    setAmountRange(filters.minAmount ?? null, newMax);
  }

  return (
    <div className="rounded-lg border border-slate-800 bg-slate-950/40 p-4">
      <div className="mb-3 flex items-center gap-2 text-sm font-medium text-gray-300">
        <DollarSign className="size-4 text-purple-400" />
        Amount range
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="min-amount" className="text-xs font-medium text-gray-500">
            Minimum
          </label>

          <input
            id="min-amount"
            type="number"
            step="0.01"
            min="0"
            value={filters.minAmount ?? ""}
            onChange={handleMinChange}
            placeholder="0.00"
            className="h-10 rounded-md border border-slate-700 bg-slate-950 px-3 text-sm text-gray-100 outline-none transition placeholder:text-gray-600 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="max-amount" className="text-xs font-medium text-gray-500">
            Maximum
          </label>

          <input
            id="max-amount"
            type="number"
            step="0.01"
            min={filters.minAmount ?? "0"}
            value={filters.maxAmount ?? ""}
            onChange={handleMaxChange}
            placeholder="No limit"
            className="h-10 rounded-md border border-slate-700 bg-slate-950 px-3 text-sm text-gray-100 outline-none transition placeholder:text-gray-600 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20"
          />
        </div>
      </div>
    </div>
  );
}
