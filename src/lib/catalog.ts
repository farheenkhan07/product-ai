import snapshot from "@/data/products.json";
import { parseCategories, parseProducts } from "@/lib/catalog-parse";
import type { Catalog } from "@/lib/types";

const PRODUCTS_URL = "https://fakestoreapi.com/products";
const CATEGORIES_URL = "https://fakestoreapi.com/products/categories";

function snapshotCatalog(): Catalog {
  const products = parseProducts(snapshot);
  return {
    products,
    categories: [...new Set(products.map((product) => product.category))],
    source: "snapshot",
  };
}

async function readJson(response: Response): Promise<unknown> {
  const contentType = response.headers.get("content-type") ?? "";
  if (!response.ok || !contentType.includes("application/json")) {
    throw new Error(`Fake Store API responded with ${response.status}.`);
  }
  return response.json() as Promise<unknown>;
}

/**
 * Server-side catalog load. The browser calls `/api/catalog` instead of
 * Fake Store directly, so a blocked response cannot fail the page on CORS.
 * The saved catalog is used only when the live API does not return JSON.
 */
export async function loadCatalog(): Promise<Catalog> {
  try {
    const [productsResponse, categoriesResponse] = await Promise.all([
      fetch(PRODUCTS_URL, { cache: "no-store" }),
      fetch(CATEGORIES_URL, { cache: "no-store" }),
    ]);
    const [productsPayload, categoriesPayload] = await Promise.all([
      readJson(productsResponse),
      readJson(categoriesResponse),
    ]);

    return {
      products: parseProducts(productsPayload),
      categories: parseCategories(categoriesPayload),
      source: "fakestoreapi",
    };
  } catch (error) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("Fake Store API unavailable, using the saved catalog.", error);
    }
    return snapshotCatalog();
  }
}
