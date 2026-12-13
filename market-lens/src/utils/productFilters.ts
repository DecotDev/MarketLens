import { Product, ProductFilters } from "@/types/product";

export type SortOption = "default" | "price-asc" | "price-desc" | "rating-desc";


 //Extracts a sorted list of unique product categories for the filter dropdown.

export function extractCategories(products: Product[]): string[] {
  const uniqueCategories = new Set<string>();

  for (const product of products) {
    if (product.category) {
      uniqueCategories.add(product.category);
    }
  }

  return Array.from(uniqueCategories).sort((a, b) => a.localeCompare(b));
}

/**
 * Filters and optionally sorts a list of products based on category, price range,
 * search query, and sort order. Designed to be called inside useMemo.
 */
export function filterAndSortProducts(
  products: Product[],
  filters: ProductFilters,
  searchQuery: string,
  sortBy: SortOption = "default",
): Product[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const parsedMinPrice =
    filters.minPrice.trim() !== "" ? Number(filters.minPrice) : null;
  const parsedMaxPrice =
    filters.maxPrice.trim() !== "" ? Number(filters.maxPrice) : null;

  const hasValidMin = parsedMinPrice !== null && !Number.isNaN(parsedMinPrice);
  const hasValidMax = parsedMaxPrice !== null && !Number.isNaN(parsedMaxPrice);

  const filtered = products.filter((product) => {
    // Filter by selected category when not set to "all"
    if (
      filters.category &&
      filters.category !== "all" &&
      product.category !== filters.category
    ) {
      return false;
    }

    // Filter by minimum price
    if (hasValidMin && product.price < parsedMinPrice) {
      return false;
    }

    // Filter by maximum price
    if (hasValidMax && product.price > parsedMaxPrice) {
      return false;
    }

    // Filter by product title search query
    if (
      normalizedQuery.length > 0 &&
      !product.title.toLowerCase().includes(normalizedQuery)
    ) {
      return false;
    }

    return true;
  });

  if (sortBy === "default") {
    return filtered;
  }

  // Clone array before sorting so input arrays are never mutated in place
  const sorted = [...filtered];

  switch (sortBy) {
    case "price-asc":
      return sorted.sort((a, b) => a.price - b.price);
    case "price-desc":
      return sorted.sort((a, b) => b.price - a.price);
    case "rating-desc":
      return sorted.sort((a, b) => b.rating - a.rating);
    default:
      return sorted;
  }
}
