import { renderRichSlot } from "@/components/rich/render-rich-slot";
import type { RichSlot } from "@/components/rich/types";
import { ProductTile } from "@/components/product-tile";
import { composeProductGrid } from "@/lib/compose-grid";
import type { Product } from "@/lib/types";

type ProductGridProps = {
  products: Product[];
  columns: number;
  slots: readonly RichSlot[];
  listExhausted: boolean;
  preferMirror?: boolean;
};

export function ProductGrid({ products, columns, slots, listExhausted, preferMirror = false }: ProductGridProps) {
  const entries = composeProductGrid(products, columns, slots, { listExhausted });

  return (
    <div
      id="product-grid"
      className="grid gap-4"
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
    >
      {entries.map((entry) =>
        entry.kind === "product" ? (
          <ProductTile key={entry.product.id} product={entry.product} preferMirror={preferMirror} />
        ) : (
          <div key={entry.slot.id} className="col-span-full">
            {renderRichSlot(entry.slot)}
          </div>
        ),
      )}
    </div>
  );
}
