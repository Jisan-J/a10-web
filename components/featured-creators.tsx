import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { getAllEquipments } from "@/lib/api/equipments"
import type { EquipmentDataType } from "@/lib/eqtype"

const CREATOR_LIMIT = 4
const FALLBACK_AVATAR = "https://i.pravatar.cc/150?img=5"

type FeaturedCreator = {
  email: string
  name: string
  storeName: string
  image: string
  publishedProducts: number
  totalSales: number
}

/**
 * Sellers of approved products, ranked by how many products they have
 * published (then by total sales).
 */
async function getFeaturedCreators(): Promise<FeaturedCreator[]> {
  try {
    const equipment: EquipmentDataType[] = await getAllEquipments()
    const creators = new Map<string, FeaturedCreator>()

    for (const item of equipment) {
      if (item.status !== "approved" || !item.seller?.email) {
        continue
      }

      const key = item.seller.email.toLowerCase()
      const creator = creators.get(key) ?? {
        email: item.seller.email,
        name: item.seller.name,
        storeName: item.seller.storeName,
        image: item.seller.image,
        publishedProducts: 0,
        totalSales: 0,
      }

      creator.publishedProducts += 1
      creator.totalSales += item.totalSales ?? 0
      creators.set(key, creator)
    }

    return [...creators.values()]
      .sort(
        (a, b) =>
          b.publishedProducts - a.publishedProducts ||
          b.totalSales - a.totalSales
      )
      .slice(0, CREATOR_LIMIT)
  } catch {
    return []
  }
}

function creatorColumns(count: number) {
  if (count >= 4) return "lg:grid-cols-4"
  if (count === 3) return "lg:grid-cols-3"

  return "lg:grid-cols-2"
}

export default async function FeaturedCreators() {
  const creators = await getFeaturedCreators()

  if (creators.length === 0) {
    return null
  }

  return (
    <section className="mt-12" aria-labelledby="featured-creators-title">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow">Meet the sellers</p>
          <h2 id="featured-creators-title" className="text-2xl font-bold">
            Featured creators
          </h2>
          <p className="muted mt-1 text-sm">
            The sellers publishing the most approved products on PixelMart.
          </p>
        </div>

        <Link className="details-btn" href="/become-a-seller">
          Become a seller
          <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>

      <div
        className={`grid gap-4 sm:grid-cols-2 ${creatorColumns(creators.length)}`}
      >
        {creators.map((creator) => (
          <Link
            key={creator.email}
            href={`/equipment?ownerEmail=${encodeURIComponent(
              creator.email
            )}&ownerName=${encodeURIComponent(creator.name)}`}
            className="glass group flex items-center gap-4 rounded-2xl border p-5 transition duration-300 hover:-translate-y-1"
          >
            <span className="relative block size-16 shrink-0 overflow-hidden rounded-full border border-purple-200/70 bg-white/80">
              <Image
                src={creator.image || FALLBACK_AVATAR}
                alt={creator.name}
                fill
                sizes="64px"
                className="object-cover"
              />
            </span>

            <span className="min-w-0 flex-1">
              <span className="block text-xs font-semibold tracking-wide text-violet-700 uppercase">
                Seller
              </span>

              <span className="mt-1 block truncate text-base font-bold text-slate-900">
                {creator.storeName || creator.name}
              </span>

              <span className="muted mt-1 block text-sm">
                {creator.publishedProducts} published{" "}
                {creator.publishedProducts === 1 ? "product" : "products"}
              </span>
            </span>

            <span className="grid size-9 shrink-0 place-items-center rounded-full border border-purple-200/70 bg-white/80 text-violet-700 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight size={16} aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  )
}
