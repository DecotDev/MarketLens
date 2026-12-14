"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { deleteProduct } from "@/services/products.api";
import { Product } from "@/types/product";
import { ProductEditForm } from "@/components/ProductEditForm";

export interface ProductDetailClientProps {
  initialProduct: Product;
}

/**
 * Interactive product detail view. Displays read-only product information to guests,
 * and unlocks edit (PUT) and delete (DELETE) controls when the user is authenticated.
 */
export function ProductDetailClient({
  initialProduct,
}: ProductDetailClientProps) {
  const router = useRouter();
  const { state: authState } = useAuth();

  const [product, setProduct] = useState<Product>(initialProduct);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [deleting, setDeleting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Sync browser document title whenever the product title updates after editing
  useEffect(() => {
    document.title = `${product.title} | MarketLens`;
    return () => {
      document.title = "MarketLens";
    };
  }, [product.title]);

  // Auto-dismiss confirmation feedback banner after 4 seconds
  useEffect(() => {
    if (!successMessage) {
      return;
    }

    const timer = setTimeout(() => {
      setSuccessMessage(null);
    }, 4000);

    return () => clearTimeout(timer);
  }, [successMessage]);

  const handleProductUpdated = (updatedProduct: Product) => {
    setProduct(updatedProduct);
    setIsEditing(false);
    setError(null);
    setSuccessMessage(
      "Product updated successfully (simulated via DummyJSON).",
    );
  };

  const handleDelete = async () => {
    if (!authState.isAuthenticated || !authState.token) {
      return;
    }

    setDeleting(true);
    setError(null);

    try {
      await deleteProduct(product.id, authState.token);
      // Redirect back to the catalog after deleting
      router.push("/");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : `Failed to delete product #${product.id}.`,
      );
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/"
          className="inline-flex items-center text-sm font-medium text-indigo-600 transition hover:text-indigo-500"
        >
          ← Back to Catalog
        </Link>
      </div>

      {successMessage && (
        <div
          role="status"
          className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
        >
          {successMessage}
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
        >
          {error}
        </div>
      )}

      <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {/* Product image */}
          <div className="flex min-h-72 items-center justify-center rounded-xl bg-slate-100 p-6">
            {product.thumbnail ? (
              <Image
                src={product.thumbnail}
                alt={product.title}
                width={420}
                height={420}
                priority
                className="max-h-80 w-auto object-contain"
              />
            ) : (
              <span className="text-sm font-medium text-slate-400">
                No image available
              </span>
            )}
          </div>

          {/* Product metadata */}
          <div className="flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold capitalize text-indigo-700">
                  {product.category}
                </span>
                {product.brand && (
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                    Brand: {product.brand}
                  </span>
                )}
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                {product.title}
              </h1>

              <p className="text-sm leading-relaxed text-slate-600">
                {product.description}
              </p>

              <div className="grid grid-cols-3 gap-3 border-y border-slate-100 py-4">
                <div>
                  <span className="block text-xs uppercase tracking-wide text-slate-500">
                    Price
                  </span>
                  <span className="text-xl font-bold text-slate-900">
                    ${product.price.toFixed(2)}
                  </span>
                </div>

                <div>
                  <span className="block text-xs uppercase tracking-wide text-slate-500">
                    Rating
                  </span>
                  <span className="text-xl font-bold text-amber-600">
                    ★ {product.rating.toFixed(1)}
                  </span>
                </div>

                <div>
                  <span className="block text-xs uppercase tracking-wide text-slate-500">
                    Stock
                  </span>
                  <span className="text-xl font-bold text-slate-900">
                    {product.stock}
                  </span>
                </div>
              </div>
            </div>

            {/* Authenticated management actions */}
            {authState.isAuthenticated && authState.token ? (
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsEditing((prev) => !prev)}
                  disabled={deleting}
                  className="cursor-pointer rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-500 disabled:opacity-60"
                >
                  {isEditing ? "Close editor" : "Edit product"}
                </button>

                <button
                  type="button"
                  onClick={handleDelete}
                  disabled={deleting}
                  className="cursor-pointer rounded-md bg-rose-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-rose-500 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {deleting ? "Deleting product..." : "Delete product"}
                </button>
              </div>
            ) : (
              <p className="rounded-lg border border-slate-100 bg-slate-50 px-4 py-3 text-xs text-slate-600">
                Viewing in read-only mode.{" "}
                <Link
                  href="/login"
                  className="font-semibold text-indigo-600 hover:underline"
                >
                  Sign in
                </Link>{" "}
                to edit or delete this product.
              </p>
            )}
          </div>
        </div>

        {/* Conditional edit form rendered only when authenticated and editing */}
        {authState.isAuthenticated && authState.token && isEditing && (
          <ProductEditForm
            product={product}
            token={authState.token}
            onUpdated={handleProductUpdated}
            onCancel={() => setIsEditing(false)}
          />
        )}
      </article>
    </div>
  );
}
