import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Flame, Star } from "lucide-react"

import { getAllEquipments } from "@/lib/api/equipments"
import type { EquipmentDataType } from "@/lib/eqtype"

const TRENDING_LIMIT = 8
const FALLBACK_IMAGE = "/images/gear-0.webp"

/**
 * Approved products ranked by their popularity metric (totalSales),
 * falling back to the rating when two products are equally popular.
 */
async function getTrendingProducts(): Promise<EquipmentDataType[]> {
  try {
    const equipment: EquipmentDataType[] = await getAllEquipments()

    return equipment
      .filter((item) => item.status === "approved")
      .sort((a, b) => {
        const sales = (b.totalSales ?? 0) - (a.totalSales ?? 0)

        return sales !== 0 ? sales : (b.rating ?? 0) - (a.rating ?? 0)
      })
      .slice(0, TRENDING_LIMIT)
  } catch {
    return []
  }
}

export default async function TrendingProducts() {
  const products = await getTrendingProducts()

  if (products.length === 0) {
    return null
  }

  return (
    <section className="mt-12" aria-labelledby="trending-products-title">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow">Popular on PixelMart</p>
          <h2 id="trending-products-title" className="text-2xl font-bold">
            Trending products
          </h2>
          <p className="muted mt-1 text-sm">
            Approved products ranked by total sales.
          </p>
        </div>

        <Link className="details-btn" href="/equipment">
          Browse all products
          <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product, index) => {
          const price = product.discountPrice ?? product.price
          const sellerName =
            product.seller?.storeName || product.seller?.name || "PixelMart"

          return (
            <Link
              key={product._id}
              href={`/equipment/${product._id}`}
              className="glass group flex h-full flex-col overflow-hidden rounded-2xl border transition duration-300 hover:-translate-y-1"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <Image
                  src={product.thumbnail || product.image || FALLBACK_IMAGE}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full border border-purple-200/70 bg-white/90 px-2.5 py-1 text-xs font-bold text-violet-700 backdrop-blur">
                  <Flame size={12} aria-hidden="true" />#{index + 1}
                </span>

                <span className="absolute top-3 right-3 rounded-full border border-purple-200/70 bg-white/90 px-2.5 py-1 text-xs font-semibold text-slate-700 backdrop-blur">
                  {product.category}
                </span>
              </div>

              <div className="flex flex-1 flex-col gap-2 p-4">
                <h3 className="line-clamp-1 text-base font-semibold">
                  {product.name}
                </h3>

                <p className="muted line-clamp-2 text-sm leading-relaxed">
                  {product.shortDescription || product.description}
                </p>

                <div className="mt-auto flex flex-col gap-3 pt-1">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="stars inline-flex items-center gap-1 font-semibold">
                      <Star size={13} fill="currentColor" aria-hidden="true" />
                      {product.rating.toFixed(1)}
                    </span>

                    <span className="font-semibold text-slate-600">
                      {product.totalSales ?? 0} sold
                    </span>
                  </div>

                  <div className="flex items-end justify-between gap-2 border-t border-slate-200 pt-3">
                    <div className="min-w-0">
                      <p className="muted truncate text-xs">by {sellerName}</p>
                      <p className="mt-0.5 text-lg font-bold">${price}</p>
                    </div>

                    <span className="grid size-9 shrink-0 place-items-center rounded-full border border-purple-200/70 bg-white/80 text-violet-700 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
