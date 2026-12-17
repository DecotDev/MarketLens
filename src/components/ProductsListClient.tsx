"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import {
  deleteProduct,
  getProducts,
  searchProducts,
} from "@/services/products.api";
import { Product, ProductFilters } from "@/types/product";
import {
  extractCategories,
  filterAndSortProducts,
  SortOption,
} from "@/utils/productFilters";
import { ProductCard } from "@/components/ProductCard";

export interface ProductsListClientProps {
  initialProducts: Product[];
}

const INITIAL_FILTERS: ProductFilters = {
  category: "all",
  minPrice: "",
  maxPrice: "",
};

/**
 * Interactive client catalog receiving SSR/ISR initial products and managing
 * local product updates, search/filter states, API re-fetches, memoized filtering,
 * and authenticated product deletion.
 */
export function ProductsListClient({
  initialProducts,
}: ProductsListClientProps) {
  const { state: authState } = useAuth();

  // Base product list initialized from the Server Component
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [filters, setFilters] = useState<ProductFilters>(INITIAL_FILTERS);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<SortOption>("default");

  // Network and mutation states
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<number | string | null>(null);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState<number>(0);

  // Skip redundant client fetch on initial mount because initialProducts came from ISR
  const hasMountedRef = useRef<boolean>(false);

  // Re-fetch products from DummyJSON when searchQuery changes or user triggers reload
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    const controller = new AbortController();
    const debounceTimer = setTimeout(async () => {
      setLoading(true);
      setError(null);

      try {
        const trimmedQuery = searchQuery.trim();
        const data = trimmedQuery
          ? await searchProducts(trimmedQuery, controller.signal)
          : await getProducts(30, controller.signal);

        if (!controller.signal.aborted) {
          setProducts(data.products);
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(
            err instanceof Error ? err.message : "Failed to fetch products",
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }, 250);

    return () => {
      clearTimeout(debounceTimer);
      controller.abort();
    };
  }, [searchQuery, refreshKey]);

  // Available categories derived from initial and current products
  const categories = useMemo(
    () => extractCategories([...initialProducts, ...products]),
    [initialProducts, products],
  );

  // Mandatory useMemo to derive the filtered and sorted product list
  const filteredProducts = useMemo(
    () => filterAndSortProducts(products, filters, searchQuery, sortBy),
    [products, filters, searchQuery, sortBy],
  );

  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS);
    setSearchQuery("");
    setSortBy("default");
    setFeedbackMessage(null);
  };

  const handleDeleteFromList = async (id: number | string) => {
    if (!authState.isAuthenticated || !authState.token) {
      return;
    }

    setDeletingId(id);
    setError(null);
    setFeedbackMessage(null);

    try {
      await deleteProduct(id, authState.token);
      // DummyJSON simulates DELETE without persisting, so we update local state
      setProducts((prevProducts) =>
        prevProducts.filter((item) => item.id !== id),
      );
      setFeedbackMessage(`Product #${id} deleted (simulated via DummyJSON).`);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : `Failed to delete product #${id}`,
      );
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section aria-label="Product catalog" className="space-y-6">
      {/* Filter and search toolbar */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <label
              htmlFor="search-title"
              className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-600"
            >
              Search by title
            </label>
            <input
              id="search-title"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="e.g. Mascara, Essence, Powder..."
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="filter-category"
              className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-600"
            >
              Category
            </label>
            <select
              id="filter-category"
              value={filters.category}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, category: e.target.value }))
              }
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm capitalize text-slate-900 focus:border-indigo-500 focus:outline-none"
            >
              <option value="all">All categories</option>
              {categories.map((category) => (
                <option key={category} value={category} className="capitalize">
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="filter-min-price"
              className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-600"
            >
              Min price ($)
            </label>
            <input
              id="filter-min-price"
              type="number"
              min="0"
              step="0.01"
              value={filters.minPrice}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, minPrice: e.target.value }))
              }
              placeholder="0"
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="filter-max-price"
              className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-600"
            >
              Max price ($)
            </label>
            <input
              id="filter-max-price"
              type="number"
              min="0"
              step="0.01"
              value={filters.maxPrice}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, maxPrice: e.target.value }))
              }
              placeholder="1000"
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none"
            />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 text-xs">
          <div className="flex items-center gap-3">
            <span className="text-slate-600">
              Showing{" "}
              <strong className="font-semibold text-slate-900">
                {filteredProducts.length}
              </strong>{" "}
              products
            </span>
            <select
              aria-label="Sort products"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs text-slate-700 focus:border-indigo-500 focus:outline-none"
            >
              <option value="default">Default order</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating-desc">Highest rated</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleResetFilters}
              className="cursor-pointer rounded-md border border-slate-300 px-3 py-1 font-medium text-slate-700 transition hover:bg-slate-50"
            >
              Reset filters
            </button>
            <button
              type="button"
              onClick={() => setRefreshKey((prev) => prev + 1)}
              className="cursor-pointer rounded-md bg-slate-900 px-3 py-1 font-medium text-white transition hover:bg-slate-700"
            >
              Reload from API
            </button>
          </div>
        </div>
      </div>

      {/* Feedback and status banners */}
      {feedbackMessage && (
        <div
          role="status"
          className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
        >
          {feedbackMessage}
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

      {loading ? (
        <div className="rounded-xl border border-slate-200 bg-white p-12 text-center text-sm font-medium text-slate-500">
          Loading products from DummyJSON...
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-12 text-center">
          <p className="text-sm font-medium text-slate-700">
            No products match your current search or filter criteria.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="mt-3 cursor-pointer rounded-md bg-indigo-600 px-4 py-1.5 text-xs font-medium text-white hover:bg-indigo-500"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isAuthenticated={authState.isAuthenticated}
              isDeleting={deletingId === product.id}
              onDelete={handleDeleteFromList}
            />
          ))}
        </div>
      )}
    </section>
  );
}
