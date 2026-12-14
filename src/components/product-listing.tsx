"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { CategoryFilter } from "@/components/category-filter";
import { EmptyState, ErrorState, LoadingState } from "@/components/listing-states";
import { ProductGrid } from "@/components/product-grid";
import { INITIAL_VISIBLE_ROWS, ROWS_PER_BATCH, richContentConfig } from "@/config/rich-content";
import { fetchCatalog } from "@/lib/fetch-catalog";
import { formatCategory } from "@/lib/format";
import type { Catalog } from "@/lib/types";
import { useColumnCount } from "@/lib/use-column-count";

export function ProductListing() {
  const columns = useColumnCount();
  const [catalog, setCatalog] = useState<Catalog | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [errorMessage, setErrorMessage] = useState("The product catalog could not be loaded.");
  const [category, setCategory] = useState("all");
  const [visibleRows, setVisibleRows] = useState(INITIAL_VISIBLE_ROWS);
  const sentinelRef = useRef<HTMLButtonElement>(null);
  const requestId = useRef(0);
  const pauseUntilExit = useRef(false);

  const load = useCallback(async () => {
    const id = requestId.current + 1;
    requestId.current = id;
    setStatus("loading");

    try {
      const next = await fetchCatalog();
      if (requestId.current !== id) return;
      setCatalog(next);
      setStatus("ready");
    } catch (error) {
      if (requestId.current !== id) return;
      setErrorMessage(error instanceof Error ? error.message : "The product catalog could not be loaded.");
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      void load();
    }, 0);
    return () => window.clearTimeout(timeout);
  }, [load]);

  const filtered =
    catalog === null
      ? []
      : category === "all"
        ? catalog.products
        : catalog.products.filter((product) => product.category === category);

  const visibleCount = visibleRows * columns;
  const visibleProducts = filtered.slice(0, visibleCount);
  const hasMore = visibleProducts.length < filtered.length;
  const rowsInList = columns > 0 ? Math.ceil(filtered.length / columns) : filtered.length;
  // The last batch stays behind the button. Scrolling it into view must not
  // remove the control before it can be seen.
  const nextBatchFinishesList = visibleRows + ROWS_PER_BATCH >= rowsInList;

  useEffect(() => {
    const node = sentinelRef.current;
    if (!node || !hasMore || nextBatchFinishesList) return;

    const observer = new IntersectionObserver((entries) => {
      const intersecting = entries.some((entry) => entry.isIntersecting);
      if (!intersecting) {
        pauseUntilExit.current = false;
        return;
      }
      if (pauseUntilExit.current) return;
      pauseUntilExit.current = true;
      setVisibleRows((rows) => rows + ROWS_PER_BATCH);
    });

    observer.observe(node);
    return () => observer.disconnect();
  }, [hasMore, visibleRows, columns, category, nextBatchFinishesList]);

  function revealMore() {
    pauseUntilExit.current = true;
    setVisibleRows((rows) => rows + ROWS_PER_BATCH);
  }

  function applyCategory(next: string) {
    pauseUntilExit.current = false;
    setCategory(next);
    setVisibleRows(INITIAL_VISIBLE_ROWS);
  }

  const resultLabel =
    category === "all"
      ? `Showing ${visibleProducts.length} of ${filtered.length} products`
      : `Showing ${visibleProducts.length} of ${filtered.length} products in ${formatCategory(category)}`;

  return (
    <div className="mt-5 flex flex-col gap-5">
      <CategoryFilter
        categories={catalog?.categories ?? []}
        value={category}
        disabled={status === "loading"}
        onChange={applyCategory}
      />

      {status === "loading" ? <LoadingState columns={columns} /> : null}
      {status === "error" ? <ErrorState message={errorMessage} onRetry={() => void load()} /> : null}

      {status === "ready" && filtered.length === 0 ? <EmptyState onClear={() => applyCategory("all")} /> : null}

      {status === "ready" && filtered.length > 0 ? (
        <>
          <p aria-live="polite" className="text-sm text-slate-600">
            {resultLabel}
          </p>
          <ProductGrid
            products={visibleProducts}
            columns={columns}
            slots={richContentConfig}
            preferMirror={catalog?.source === "snapshot"}
          />
          {hasMore ? (
            <button
              ref={sentinelRef}
              type="button"
              onClick={revealMore}
              className="mx-auto text-sm font-medium text-slate-700 underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-600"
            >
              ↓ Continue loading products ↓
            </button>
          ) : null}
        </>
      ) : null}
    </div>
  );
}
