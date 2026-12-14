import type { RichSlot } from "@/components/rich/types";

/**
 * Rich content inserted into the product grid.
 *
 * Change `afterRow` to move a component. The grid renderer does not mention
 * this banner or this row. Add another object to this array to insert another
 * component, then register its `type` in `render-rich-slot.tsx`.
 */
export const richContentConfig: readonly RichSlot[] = [
  {
    id: "discover-more",
    type: "promo-banner",
    afterRow: 2,
    props: {
      title: "More from the catalog",
      subtitle: "Clothing, jewelry, and electronics, with a price and rating on every item.",
    },
  },
];

export const INITIAL_VISIBLE_ROWS = 4;
export const ROWS_PER_BATCH = 2;
