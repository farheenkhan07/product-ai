import { parseCatalog } from "@/lib/catalog-parse";
import type { Catalog } from "@/lib/types";

export async function fetchCatalog(): Promise<Catalog> {
  const response = await fetch("/api/catalog", { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`Catalog request failed (${response.status}).`);
  }
  return parseCatalog((await response.json()) as unknown);
}
