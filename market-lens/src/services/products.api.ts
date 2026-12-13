import { Product, ProductsResponse } from "@/types/product";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://dummyjson.com";

export interface UpdateProductPayload {
  title?: string;
  price?: number;
  stock?: number;
  category?: string;
  description?: string;
}

/**
 * Fetches a list of products from DummyJSON, supporting optional request abortion
 * and Next.js Incremental Static Regeneration (ISR) revalidation.
 */
export async function getProducts(
  limit = 30,
  signal?: AbortSignal,
  revalidateSeconds?: number,
): Promise<ProductsResponse> {
  const requestInit: RequestInit & { next?: { revalidate: number } } = {
    signal,
  };

  if (typeof revalidateSeconds === "number") {
    requestInit.next = { revalidate: revalidateSeconds };
  }

  const response = await fetch(
    `${API_URL}/products?limit=${limit}`,
    requestInit,
  );

  if (!response.ok) {
    throw new Error(`Failed to load products (${response.status})`);
  }

  return response.json();
}

//Searches products on DummyJSON by query string.

export async function searchProducts(
  query: string,
  signal?: AbortSignal,
): Promise<ProductsResponse> {
  const response = await fetch(
    `${API_URL}/products/search?q=${encodeURIComponent(query)}&limit=30`,
    { signal },
  );

  if (!response.ok) {
    throw new Error(`Failed to search products (${response.status})`);
  }

  return response.json();
}

//Fetches a single product by ID, with optional ISR revalidation.

export async function getProductById(
  id: string,
  revalidateSeconds?: number,
): Promise<Product> {
  const requestInit: RequestInit & { next?: { revalidate: number } } = {};

  if (typeof revalidateSeconds === "number") {
    requestInit.next = { revalidate: revalidateSeconds };
  }

  const response = await fetch(`${API_URL}/products/${id}`, requestInit);

  if (!response.ok) {
    throw new Error(`Failed to load product #${id} (${response.status})`);
  }

  return response.json();
}

//Sends a simulated PUT request to update a product using the user's bearer token.

export async function updateProduct(
  id: string | number,
  payload: UpdateProductPayload,
  token: string,
): Promise<Product> {
  const response = await fetch(`${API_URL}/products/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(`Failed to update product #${id} (${response.status})`);
  }

  return response.json();
}

// Sends a simulated DELETE request to remove a product using the user's bearer token.

export async function deleteProduct(
  id: string | number,
  token: string,
): Promise<Product & { isDeleted?: boolean }> {
  const response = await fetch(`${API_URL}/products/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to delete product #${id} (${response.status})`);
  }

  return response.json();
}
