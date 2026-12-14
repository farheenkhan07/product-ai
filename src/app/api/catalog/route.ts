import { connection } from "next/server";
import { loadCatalog } from "@/lib/catalog";

export async function GET() {
  await connection();
  const catalog = await loadCatalog();
  return Response.json(catalog);
}
