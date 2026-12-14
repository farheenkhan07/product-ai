import { formatCategory } from "@/lib/format";

type CategoryFilterProps = {
  categories: string[];
  value: string;
  disabled?: boolean;
  onChange: (category: string) => void;
};

export function CategoryFilter({ categories, value, disabled = false, onChange }: CategoryFilterProps) {
  const filtered = value !== "all";

  return (
    <div className="flex flex-wrap items-end gap-3">
      <div className="flex min-w-56 flex-col gap-1">
        <label htmlFor="category" className="text-sm font-medium text-slate-700">
          Category
        </label>
        <select
          id="category"
          value={value}
          disabled={disabled}
          onChange={(event) => onChange(event.target.value)}
          className="h-11 rounded-lg border border-slate-300 bg-white px-3 text-slate-900 shadow-sm outline-none focus-visible:border-sky-500 focus-visible:ring-2 focus-visible:ring-sky-200 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <option value="all">All categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {formatCategory(category)}
            </option>
          ))}
        </select>
      </div>
      {filtered ? (
        <button
          type="button"
          onClick={() => onChange("all")}
          className="h-11 rounded-lg px-3 text-sm font-medium text-sky-800 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
        >
          Clear filter
        </button>
      ) : null}
    </div>
  );
}
