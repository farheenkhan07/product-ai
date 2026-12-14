import { uniqueById } from "@/lib/compose-grid";
import type { Catalog, CatalogSource, Product } from "@/lib/types";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function readProduct(value: unknown): Product | null {
  if (!isRecord(value)) return null;
  const rating = value.rating;
  if (
    typeof value.id !== "number" ||
    typeof value.title !== "string" ||
    typeof value.price !== "number" ||
    typeof value.description !== "string" ||
    typeof value.category !== "string" ||
    typeof value.image !== "string" ||
    !isRecord(rating) ||
    typeof rating.rate !== "number" ||
    typeof rating.count !== "number"
  ) {
    return null;
  }

  return {
    id: value.id,
    title: value.title.trim(),
    price: value.price,
    description: value.description.trim(),
    category: value.category,
    image: value.image,
    rating: { rate: rating.rate, count: rating.count },
  };
}

export function parseProducts(value: unknown): Product[] {
  if (!Array.isArray(value)) {
    throw new Error("Product catalog was not a list.");
  }

  const products = value.flatMap((item) => {
    const product = readProduct(item);
    return product ? [product] : [];
  });

  if (products.length === 0) {
    throw new Error("Product catalog did not include any products.");
  }

  return uniqueById(products);
}

export function parseCategories(value: unknown): string[] {
  if (!Array.isArray(value) || value.some((item) => typeof item !== "string")) {
    throw new Error("Category list was not a list of names.");
  }

  return [...new Set(value)];
}

export function parseCatalog(value: unknown): Catalog {
  if (!isRecord(value)) {
    throw new Error("Catalog response was not an object.");
  }

  const source: CatalogSource = value.source === "fakestoreapi" ? "fakestoreapi" : "snapshot";
  return {
    products: parseProducts(value.products),
    categories: parseCategories(value.categories),
    source,
  };
}
