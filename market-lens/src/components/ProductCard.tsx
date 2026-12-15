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
 * Polished storefront product card with image stage, rating pill,
 * stock indicator, detail link, and authenticated delete action.
 */
export function ProductCard({
  product,
  isAuthenticated,
  isDeleting,
  onDelete,
}: ProductCardProps) {
  const isLowStock = product.stock <= 10;

  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-lg">
      <div>
        <Link href={`/products/${product.id}`} className="block">
          <div className="relative flex h-48 w-full items-center justify-center overflow-hidden bg-gradient-to-b from-slate-50 to-slate-100/90 p-4">
            <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold capitalize text-indigo-700 shadow-2xs backdrop-blur-xs">
              {product.category}
            </span>
            <span className="absolute top-3 right-3 rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700 ring-1 ring-amber-200/70">
              ★ {product.rating.toFixed(1)}
            </span>

            {product.thumbnail ? (
              <Image
                src={product.thumbnail}
                alt={product.title}
                width={320}
                height={192}
                className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
              />
            ) : (
              <span className="text-xs font-medium text-slate-400">
                No image available
              </span>
            )}
          </div>

          <div className="p-5 pb-3">
            <h2 className="line-clamp-1 text-base font-semibold text-slate-900 transition group-hover:text-indigo-600">
              {product.title}
            </h2>
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500">
              {product.description}
            </p>
          </div>
        </Link>
      </div>

      <div className="px-5 pt-2 pb-5">
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold tracking-tight text-slate-900">
            ${product.price.toFixed(2)}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
            <span
              className={`h-2 w-2 rounded-full ${
                isLowStock ? "bg-amber-500" : "bg-emerald-500"
              }`}
            />
            {product.stock} in stock
          </span>
        </div>

        <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-3.5">
          <Link
            href={`/products/${product.id}`}
            className="flex-1 rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-center text-xs font-semibold text-slate-700 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
          >
            View details
          </Link>

          {isAuthenticated && (
            <button
              type="button"
              disabled={isDeleting}
              onClick={() => onDelete(product.id)}
              className="cursor-pointer rounded-lg bg-rose-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-rose-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
