import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Star } from "lucide-react"

import type { MarketplaceProduct } from "@/lib/api/marketplace"

function productPath(product: MarketplaceProduct) {
  return `/products/${encodeURIComponent(product.slug)}`
}

export function ProductCard({ product }: { product: MarketplaceProduct }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-violet-300 hover:shadow-lg">
      <Link
        href={productPath(product)}
        className="relative block aspect-[4/3] overflow-hidden bg-slate-100"
        aria-label={`View ${product.name}`}
      >
        <Image
          src={product.thumbnail}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-300 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm">
          {product.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h2 className="line-clamp-1 text-base font-semibold text-slate-900">
              <Link href={productPath(product)}>{product.name}</Link>
            </h2>
            <p className="mt-1 line-clamp-2 min-h-10 text-sm text-slate-500">
              {product.shortDescription}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-1 text-sm font-medium text-amber-600">
            <Star size={15} fill="currentColor" aria-hidden="true" />
            {product.rating.toFixed(1)}
          </div>
        </div>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-slate-100 pt-4">
          <div>
            <p className="text-xs text-slate-500">
              by {product.seller.storeName || product.seller.name}
            </p>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-lg font-bold text-slate-900">
                ${(product.discountPrice ?? product.price).toFixed(2)}
              </span>
              {product.discountPrice !== null && (
                <span className="text-sm text-slate-400 line-through">
                  ${product.price.toFixed(2)}
                </span>
              )}
            </div>
          </div>
          <Link
            href={productPath(product)}
            className="inline-flex min-h-10 items-center gap-1 rounded-lg bg-violet-700 px-3 text-sm font-semibold text-white transition hover:bg-violet-800"
          >
            Details
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  )
}
