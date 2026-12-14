import { ProductListing } from "@/components/product-listing";

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-10">
      <section className="w-full rounded-2xl border border-sky-200 bg-slate-50 p-4 shadow-sm sm:p-6">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">Product Listing Page</h1>
        <ProductListing />
      </section>
    </main>
  );
}
