import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { composeProductGrid, uniqueById, type SlotPlacement } from "./compose-grid.ts";

type Item = { id: number };

const banner = (afterRow: number, id = "banner"): SlotPlacement & { type: "promo-banner" } => ({
  id,
  afterRow,
  type: "promo-banner",
});

function ids(entries: ReturnType<typeof composeProductGrid<Item, SlotPlacement>>) {
  return entries.map((entry) => (entry.kind === "product" ? entry.product.id : entry.slot.id));
}

describe("composeProductGrid", () => {
  it("inserts a slot after the configured visual row, not a fixed product index", () => {
    const products = Array.from({ length: 10 }, (_, index) => ({ id: index + 1 }));

    assert.deepEqual(ids(composeProductGrid(products, 4, [banner(2)])), [
      1, 2, 3, 4, 5, 6, 7, 8, "banner", 9, 10,
    ]);
    assert.deepEqual(ids(composeProductGrid(products, 2, [banner(2)])), [
      1, 2, 3, 4, "banner", 5, 6, 7, 8, 9, 10,
    ]);
  });

  it("follows the config when the row changes", () => {
    const products = Array.from({ length: 8 }, (_, index) => ({ id: index + 1 }));

    assert.deepEqual(ids(composeProductGrid(products, 4, [banner(1)])), [
      1, 2, 3, 4, "banner", 5, 6, 7, 8,
    ]);
  });

  it("keeps a slot out until its row is complete", () => {
    const products = Array.from({ length: 6 }, (_, index) => ({ id: index + 1 }));

    assert.deepEqual(ids(composeProductGrid(products, 4, [banner(2)], { listExhausted: false })), [
      1, 2, 3, 4, 5, 6,
    ]);
  });

  it("appends unmet slots once every matching product is visible", () => {
    const products = Array.from({ length: 6 }, (_, index) => ({ id: index + 1 }));

    assert.deepEqual(ids(composeProductGrid(products, 4, [banner(2)], { listExhausted: true })), [
      1, 2, 3, 4, 5, 6, "banner",
    ]);
  });

  it("preserves config order for two slots on the same row", () => {
    const products = Array.from({ length: 4 }, (_, index) => ({ id: index + 1 }));
    const entries = composeProductGrid(products, 4, [banner(1, "first"), banner(1, "second")], {
      listExhausted: true,
    });

    assert.deepEqual(ids(entries), [1, 2, 3, 4, "first", "second"]);
  });

  it("ignores a non-positive row and treats a bad column count as one column", () => {
    const products = [{ id: 1 }, { id: 2 }];

    assert.deepEqual(ids(composeProductGrid(products, 0, [banner(0)], { listExhausted: true })), [
      1, 2,
    ]);
  });
});

describe("uniqueById", () => {
  it("keeps the first product when an id is repeated", () => {
    const items = [
      { id: 1, title: "first" },
      { id: 2, title: "second" },
      { id: 1, title: "duplicate" },
    ];

    assert.deepEqual(uniqueById(items), [
      { id: 1, title: "first" },
      { id: 2, title: "second" },
    ]);
  });
});
