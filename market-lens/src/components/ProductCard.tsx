"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types/product";

export interface ProductCardProps {
  product: Product;
  isAuthenticated: boolean;
  isDeleting: boolean;
  onDelete: (id: number | string) => void;
}

/**
 * Displays a single product card with optimized Next.js Image, key metrics,
 * navigation to the product detail page, and an optional delete button for logged-in users.
 */
export function ProductCard({
  product,
  isAuthenticated,
  isDeleting,
  onDelete,
}: ProductCardProps) {
  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition hover:border-indigo-300 hover:shadow-md">
      <div>
        <Link href={`/products/${product.id}`} className="group block">
          <div className="relative mb-3 flex h-44 w-full items-center justify-center overflow-hidden rounded-lg bg-slate-100">
            {product.thumbnail ? (
              <Image
                src={product.thumbnail}
                alt={product.title}
                width={320}
                height={176}
                className="h-full w-full object-contain p-2 transition duration-200 group-hover:scale-105"
              />
            ) : (
              <span className="text-xs font-medium text-slate-400">
                No image available
              </span>
            )}
          </div>

          <span className="inline-block rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium capitalize text-indigo-700">
            {product.category}
          </span>

          <h2 className="mt-2 line-clamp-1 text-base font-semibold text-slate-900 group-hover:text-indigo-600">
            {product.title}
          </h2>
        </Link>

        <div className="mt-3 flex items-baseline justify-between">
          <span className="text-lg font-bold text-slate-900">
            ${product.price.toFixed(2)}
          </span>
          <span className="text-xs font-medium text-amber-600">
            ★ {product.rating.toFixed(1)}
          </span>
        </div>

        <p className="mt-1 text-xs text-slate-500">
          Stock:{" "}
          <strong className="font-medium text-slate-700">
            {product.stock}
          </strong>{" "}
          units
        </p>
      </div>

      <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-3">
        <Link
          href={`/products/${product.id}`}
          className="flex-1 rounded-md border border-slate-300 px-3 py-1.5 text-center text-xs font-medium text-slate-700 transition hover:bg-slate-50"
        >
          View details
        </Link>

        {isAuthenticated && (
          <button
            type="button"
            disabled={isDeleting}
            onClick={() => onDelete(product.id)}
            className="cursor-pointer rounded-md bg-rose-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-rose-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isDeleting ? "Deleting..." : "Delete"}
          </button>
        )}
      </div>
    </article>
  );
}
