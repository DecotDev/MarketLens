import { ProductsListClient } from "@/components/ProductsListClient";
import { getProducts } from "@/services/products.api";
import { Product } from "@/types/product";

// Mandatory ISR configuration: revalidate cached catalog every 60 seconds
export const revalidate = 60;

/**
 * Home catalog page implemented as a Next.js Server Component with ISR.
 * Fetches the initial 30 products on the server and passes them to ProductsListClient.
 */
export default async function HomePage() {
  let initialProducts: Product[] = [];
  let loadError: string | null = null;

  try {
    const response = await getProducts(30, undefined, 60);
    initialProducts = response.products;
  } catch (err) {
    loadError =
      err instanceof Error
        ? err.message
        : "Unable to load initial catalog from DummyJSON.";
  }

  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-6 text-white shadow-sm sm:p-8">
        <div className="relative z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-indigo-200 ring-1 ring-white/15">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Server Component • ISR 60s Revalidation
            </div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Explore the Product Catalog
            </h1>
            <p className="max-w-2xl text-sm text-slate-300">
              Browse curated items from DummyJSON, filter instantaneously by
              category or price range, and sign in to edit or manage inventory.
            </p>
          </div>
        </div>
      </section>

      {loadError ? (
        <div
          role="alert"
          className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
        >
          {loadError}
        </div>
      ) : (
        <ProductsListClient initialProducts={initialProducts} />
      )}
    </div>
  );
}
