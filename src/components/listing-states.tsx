type LoadingStateProps = {
  columns: number;
};

export function LoadingState({ columns }: LoadingStateProps) {
  return (
    <div role="status" aria-live="polite" className="grid gap-4" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
      <span className="sr-only">Loading products</span>
      {Array.from({ length: columns * 2 }, (_, index) => (
        <div key={index} className="animate-pulse rounded-xl border border-slate-200 bg-white p-3" aria-hidden="true">
          <div className="mb-3 aspect-square rounded-lg bg-slate-200" />
          <div className="h-4 w-4/5 rounded bg-slate-200" />
          <div className="mt-2 h-4 w-2/5 rounded bg-slate-200" />
          <div className="mt-4 h-10 rounded-lg bg-slate-200" />
        </div>
      ))}
    </div>
  );
}

type EmptyStateProps = {
  onClear: () => void;
};

export function EmptyState({ onClear }: EmptyStateProps) {
  return (
    <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
      <h2 className="text-lg font-semibold text-slate-900">No products in this category</h2>
      <p className="mt-2 text-slate-600">Clear the filter to see the full catalog again.</p>
      <button
        type="button"
        onClick={onClear}
        className="mt-5 h-10 rounded-lg bg-slate-900 px-4 text-sm font-semibold text-white hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
      >
        Clear filter
      </button>
    </div>
  );
}

type ErrorStateProps = {
  message: string;
  onRetry: () => void;
};

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-6 py-12 text-center">
      <h2 className="text-lg font-semibold text-red-950">Couldn’t load products</h2>
      <p className="mt-2 text-red-900">{message}</p>
      <button
        type="button"
        onClick={onRetry}
        className="mt-5 h-10 rounded-lg bg-slate-900 px-4 text-sm font-semibold text-white hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
      >
        Try again
      </button>
    </div>
  );
}
