/**
 * Turns a product list plus a slot config into a single render sequence.
 * The grid does not know what a slot looks like. It only knows that a slot
 * occupies the full width and belongs after a visual row.
 */

export type SlotPlacement = {
  id: string;
  /** 1-based visual row. The slot renders after this row is full. */
  afterRow: number;
};

export type GridEntry<T, S extends SlotPlacement> =
  | { kind: "product"; product: T }
  | { kind: "rich"; slot: S };

export type ComposeOptions = {
  /**
   * True when every matching product is included in `products`.
   * Slots whose row was never completed are then appended, so a short
   * filtered list still shows configured content.
   */
  listExhausted?: boolean;
};

export function uniqueById<T extends { id: number }>(items: readonly T[]): T[] {
  const seen = new Set<number>();
  const unique: T[] = [];

  for (const item of items) {
    if (seen.has(item.id)) continue;
    seen.add(item.id);
    unique.push(item);
  }

  return unique;
}

function slotsByRow<S extends SlotPlacement>(slots: readonly S[]): Map<number, S[]> {
  const grouped = new Map<number, S[]>();

  for (const slot of slots) {
    if (!Number.isInteger(slot.afterRow) || slot.afterRow < 1) continue;
    const group = grouped.get(slot.afterRow);
    if (group) group.push(slot);
    else grouped.set(slot.afterRow, [slot]);
  }

  return grouped;
}

export function composeProductGrid<T, S extends SlotPlacement>(
  products: readonly T[],
  columns: number,
  slots: readonly S[],
  options: ComposeOptions = {},
): GridEntry<T, S>[] {
  const width = Number.isInteger(columns) && columns > 0 ? columns : 1;
  const pending = slotsByRow(slots);
  const entries: GridEntry<T, S>[] = [];

  products.forEach((product, index) => {
    entries.push({ kind: "product", product });

    const filled = (index + 1) % width === 0;
    if (!filled) return;

    const row = (index + 1) / width;
    const rowSlots = pending.get(row);
    if (!rowSlots) return;

    for (const slot of rowSlots) {
      entries.push({ kind: "rich", slot });
    }
    pending.delete(row);
  });

  if (options.listExhausted && pending.size > 0) {
    const remaining = [...pending.entries()].sort(([rowA], [rowB]) => rowA - rowB);
    for (const [, rowSlots] of remaining) {
      for (const slot of rowSlots) {
        entries.push({ kind: "rich", slot });
      }
    }
  }

  return entries;
}
