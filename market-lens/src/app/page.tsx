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
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Product Catalog
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Initial dataset loaded via Server Component with ISR (60s
            revalidation) from DummyJSON.
          </p>
        </div>
      </div>

      {loadError ? (
        <div
          role="alert"
          className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
        >
          {loadError}
        </div>
      ) : (
        <ProductsListClient initialProducts={initialProducts} />
      )}
    </div>
  );
}
