"use client";

import React, { useState } from "react";
import { updateProduct } from "@/services/products.api";
import { Product } from "@/types/product";

export interface ProductEditFormProps {
  product: Product;
  token: string;
  onUpdated: (updatedProduct: Product) => void;
  onCancel: () => void;
}

/**
 * Controlled form component allowing authenticated users to edit product fields
 * and submit a simulated PUT /products/:id request to DummyJSON.
 */
export function ProductEditForm({
  product,
  token,
  onUpdated,
  onCancel,
}: ProductEditFormProps) {
  const [title, setTitle] = useState<string>(product.title);
  const [category, setCategory] = useState<string>(product.category);
  const [price, setPrice] = useState<string>(String(product.price));
  const [stock, setStock] = useState<string>(String(product.stock));
  const [description, setDescription] = useState<string>(product.description);

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const parsedPrice = Number(price);
    const parsedStock = Number(stock);

    if (!title.trim() || !category.trim()) {
      setError("Title and category are required.");
      return;
    }

    if (Number.isNaN(parsedPrice) || parsedPrice < 0) {
      setError("Price must be a valid non-negative number.");
      return;
    }

    if (!Number.isInteger(parsedStock) || parsedStock < 0) {
      setError("Stock must be a valid non-negative integer.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const apiResponse = await updateProduct(
        product.id,
        {
          title: title.trim(),
          category: category.trim(),
          price: parsedPrice,
          stock: parsedStock,
          description: description.trim(),
        },
        token,
      );

      // Merge returned fields with existing product data (e.g., thumbnail, rating)
      onUpdated({
        ...product,
        ...apiResponse,
        title: apiResponse.title ?? title.trim(),
        category: apiResponse.category ?? category.trim(),
        price:
          typeof apiResponse.price === "number"
            ? apiResponse.price
            : parsedPrice,
        stock:
          typeof apiResponse.stock === "number"
            ? apiResponse.stock
            : parsedStock,
        description: apiResponse.description ?? description.trim(),
      });
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to update product.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-6 space-y-4 rounded-xl border border-indigo-200 bg-indigo-50/40 p-5"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-slate-900">
          Edit Product #{product.id}
        </h2>
        <span className="text-xs text-slate-500">
          Simulated PUT via DummyJSON
        </span>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-800"
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label
            htmlFor="edit-title"
            className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-700"
          >
            Title
          </label>
          <input
            id="edit-title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            disabled={loading}
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none disabled:opacity-60"
          />
        </div>

        <div>
          <label
            htmlFor="edit-category"
            className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-700"
          >
            Category
          </label>
          <input
            id="edit-category"
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            disabled={loading}
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none disabled:opacity-60"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label
              htmlFor="edit-price"
              className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-700"
            >
              Price ($)
            </label>
            <input
              id="edit-price"
              type="number"
              min="0"
              step="0.01"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              disabled={loading}
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none disabled:opacity-60"
            />
          </div>

          <div>
            <label
              htmlFor="edit-stock"
              className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-700"
            >
              Stock
            </label>
            <input
              id="edit-stock"
              type="number"
              min="0"
              step="1"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              disabled={loading}
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none disabled:opacity-60"
            />
          </div>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="edit-description"
            className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-700"
          >
            Description
          </label>
          <textarea
            id="edit-description"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={loading}
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none disabled:opacity-60"
          />
        </div>
      </div>

      <div className="flex items-center justify-end gap-2 pt-2">
        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          className="cursor-pointer rounded-md border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-60"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="cursor-pointer rounded-md bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Saving changes..." : "Save changes"}
        </button>
      </div>
    </form>
  );
}
