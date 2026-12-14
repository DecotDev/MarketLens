import Link from "next/link";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import { getProductById } from "@/services/products.api";
import { Product } from "@/types/product";

// Optional ISR revalidation on product detail pages (60 seconds)
export const revalidate = 60;

interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

/**
 * Product detail page (/products/[id]) implemented as a Server Component.
 * Fetches the requested product from DummyJSON on the server and passes it
 * to ProductDetailClient for authenticated editing and deletion.
 */
export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { id } = await params;

  let product: Product | null = null;
  let loadError: string | null = null;

  try {
    product = await getProductById(id, 60);
  } catch (err) {
    loadError =
      err instanceof Error
        ? err.message
        : `Unable to load product #${id} from DummyJSON.`;
  }

  if (loadError || !product) {
    return (
      <div className="space-y-4">
        <Link
          href="/"
          className="inline-flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-500"
        >
          ← Back to Catalog
        </Link>
        <div
          role="alert"
          className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
        >
          {loadError ?? `Product #${id} was not found.`}
        </div>
      </div>
    );
  }

  return <ProductDetailClient initialProduct={product} />;
}
