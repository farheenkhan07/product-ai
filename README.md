# Product Listing Page

A mock storefront listing built with Next.js, React, and TypeScript. Products come from the [Fake Store API](https://fakestoreapi.com/). The page filters by category without a reload, reveals more products as you scroll, and inserts a full-width banner after a visual row chosen in configuration.

## Run locally

```bash
npm install
npm run dev
```

Open the URL printed by the dev server. `npm run test` checks the grid composer. `npm run lint` runs ESLint.

## What the page does

- Responsive grid: 2 columns on a phone, 3 on a tablet, 4 on a desktop. The same column count drives both the CSS grid and the row math, so a slot configured for “row 2” stays after the second visual row when the window changes size.
- Each tile shows the image, title, price, star rating, and an Add to Cart button. The button confirms the click on that tile only. There is no cart, and nothing is stored.
- Category filter, including All categories and Clear filter. Changing it resets the scroll window and does not reload the document.
- Infinite scroll reveals two more rows at a time, from a sentinel button that also works with the keyboard. Products are deduplicated by id before they are shown, and loading stops when every match is visible.
- Loading, empty, and error states. The browser asks this app for `/api/catalog`. That route reads the live Fake Store API and, if the response is not JSON, returns a saved copy of the same 20-product catalog. The shopper still sees the catalog; the fallback is not shown as an error.

## Rich content

The banner is not hardcoded in the grid. [`src/config/rich-content.ts`](src/config/rich-content.ts) lists slots. Change `afterRow` to move the banner. [`src/lib/compose-grid.ts`](src/lib/compose-grid.ts) only knows that a slot has an id and a row. It never imports the banner. The banner heading is “Discover more products.” The diagram’s other lines, “full-width rich content component” and “configured to appear after product row 2,” describe the requirement. They are not shown. The banner is omitted when the list never completes that row, such as a short category on a wide screen.

To add another component type:

1. Add a variant to `RichSlot` in `src/components/rich/types.ts`.
2. Build the component.
3. Handle the new `type` in `src/components/rich/render-rich-slot.tsx`. The switch is exhaustive, so TypeScript will fail until that case exists.
4. Add an entry to `richContentConfig`.

“Continue loading products” sits under the rows that follow the banner, and it stays there until it is clicked when that click would show the rest of the list. A category that already fits on the first page has nothing further to load, so the button is not shown.

## Data loading

Fake Store returns the whole catalog in one response and has no cursor. The page requests `/products` and `/products/categories` once, drops duplicate ids, then reveals that list in row batches. Asking the API for a larger `limit` on every scroll would refetch products the page already has. Deduplication stays at that boundary so a future paged source can append safely.

`src/data/products.json` is a saved copy of the Fake Store catalog. It is used only when the live API does not return JSON. The listing does not show a warning in that case, because the products are the same catalog.

Each product still stores the Fake Store image URL. While the live catalog is in use, tiles request that URL. While the saved catalog is in use, tiles skip that host, because it is the same one that just failed, and request the same file from the public image CDN. A local placeholder is the last resort.

## AI tools

This implementation was built with Cursor’s coding agent (Grok). The agent was directed to keep insertion row, component type, and grid rendering separate, to page by visual rows so the banner survives responsive reflow, and to dedupe at the catalog boundary rather than inside the tile. The grid composer is covered by unit tests; the page was then checked in a browser.

## Known limitations

- Add to Cart does not keep a basket. With more time, a small cart context could count items without changing the tiles.
- Filters live in component state, so a filtered view is not a shareable URL. `history.replaceState` after mount would add that without a document reload.
- The saved catalog is a fallback, not a second source of truth. Prices and stock are whatever Fake Store returns.
- Images that neither Fake Store nor the public image CDN will serve are replaced with a local placeholder. The stored image URL is still the one from the API.
- There is no virtualization. The catalog has 20 products, so it is unnecessary. A larger catalog would window the DOM as well as the data.
