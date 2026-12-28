import Image from "next/image"
import Link from "next/link"
import { connection } from "next/server"
import { ArrowRight, CheckCircle2, Search, Sparkles, Star } from "lucide-react"

import {
  getFeaturedCreators,
  getFeaturedReviews,
  getProductCategories,
  getProducts,
} from "@/lib/api/marketplace"
import { ProductCard } from "@/components/marketplace/product-card"

export async function Home() {
  await connection()

  const [featured, trending, recent, categories, creators, reviews] =
    await Promise.all([
      getProducts({ sort: "featured", page: "1", pageSize: "6" }),
      getProducts({ sort: "best_selling", page: "1", pageSize: "4" }),
      getProducts({ sort: "recent", page: "1", pageSize: "4" }),
      getProductCategories(),
      getFeaturedCreators(),
      getFeaturedReviews(),
    ])

  const heroProduct = featured.products[0]

  return (
    <main className="flex-1">
      <section className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-20">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-violet-50 px-3 py-1.5 text-sm font-semibold text-violet-800">
            <Sparkles size={15} aria-hidden="true" />
            A marketplace for digital creators
          </p>
          <h1 className="mt-6 max-w-2xl text-4xl font-semibold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            Digital tools to{" "}
            <span className="text-violet-700">make your next idea real.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
            Find thoughtfully made templates, design assets, and resources from
            independent creators.
          </p>
          <form
            action="/products"
            method="get"
            className="mt-7 flex max-w-xl gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-lg shadow-slate-900/5"
          >
            <label className="flex min-w-0 flex-1 items-center gap-2 px-2">
              <Search
                className="shrink-0 text-slate-400"
                size={19}
                aria-hidden="true"
              />
              <input
                className="min-h-11 w-full border-0 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                name="search"
                placeholder="Search templates, assets, creators..."
                aria-label="Search digital products"
              />
            </label>
            <button
              className="min-h-11 shrink-0 rounded-xl bg-violet-700 px-5 text-sm font-semibold text-white hover:bg-violet-800"
              type="submit"
            >
              Search
            </button>
          </form>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-slate-950 px-5 font-semibold text-white hover:bg-slate-800"
              href="/products"
            >
              Explore products
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link
              className="inline-flex min-h-11 items-center rounded-xl border border-slate-300 bg-white px-5 font-semibold text-slate-800 hover:bg-slate-50"
              href="/become-a-seller"
            >
              Become a seller
            </Link>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          {heroProduct ? (
            <Link
              className="group relative block aspect-[4/3] overflow-hidden rounded-[28px] bg-slate-100 shadow-2xl shadow-violet-900/10"
              href={`/products/${encodeURIComponent(heroProduct.slug)}`}
            >
              <Image
                src={heroProduct.thumbnail}
                alt={heroProduct.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 to-transparent p-6 pt-16 text-white">
                <p className="text-sm text-white/75">Featured this week</p>
                <p className="mt-1 text-xl font-semibold">{heroProduct.name}</p>
                <p className="mt-1 text-sm text-white/75">
                  by {heroProduct.seller.storeName || heroProduct.seller.name}
                </p>
              </div>
            </Link>
          ) : (
            <div className="grid aspect-[4/3] place-items-center rounded-[28px] bg-violet-50 text-violet-700">
              <Sparkles size={48} aria-hidden="true" />
            </div>
          )}
          <div className="absolute -bottom-5 -left-3 hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-xl sm:block">
            <p className="flex items-center gap-2 text-sm font-semibold text-slate-900">
              <CheckCircle2
                className="text-emerald-600"
                size={17}
                aria-hidden="true"
              />
              Curated digital goods
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Made by independent creators
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Link
                className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-violet-300 hover:bg-violet-50 hover:text-violet-800"
                href={`/products?category=${encodeURIComponent(category.name)}`}
                key={category._id ?? category.slug}
              >
                {category.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-violet-700">
              Handpicked
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-slate-950">
              Featured products
            </h2>
          </div>
          <Link
            className="hidden items-center gap-1 text-sm font-semibold text-violet-700 hover:text-violet-900 sm:inline-flex"
            href="/products?sort=featured"
          >
            Browse all <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        {featured.products.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.products.slice(0, 6).map((product) => (
              <ProductCard
                key={product._id ?? product.slug}
                product={product}
              />
            ))}
          </div>
        ) : (
          <p className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-500">
            No featured products are available right now.
          </p>
        )}
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.14em] text-teal-700">
                Popular right now
              </p>
              <h2 className="mt-1 text-2xl font-semibold text-slate-950">
                Trending products
              </h2>
            </div>
            <Link
              className="hidden items-center gap-1 text-sm font-semibold text-violet-700 hover:text-violet-900 sm:inline-flex"
              href="/products?sort=best_selling"
            >
              See what&apos;s popular <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {trending.products.map((product) => (
              <ProductCard
                key={product._id ?? product.slug}
                product={product}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-6">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-violet-700">
            Fresh from the community
          </p>
          <h2 className="mt-1 text-2xl font-semibold text-slate-950">
            Recently added
          </h2>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {recent.products.map((product) => (
            <ProductCard key={product._id ?? product.slug} product={product} />
          ))}
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="mb-6">
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-violet-700">
              Independent creators
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-slate-950">
              Meet the makers
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {creators.map((creator) => (
              <Link
                className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-violet-300 hover:shadow-md"
                href={`/creators/${encodeURIComponent(creator.slug)}`}
                key={creator.slug}
              >
                <div className="relative size-12 shrink-0 overflow-hidden rounded-full bg-slate-100">
                  <Image
                    src={creator.image}
                    alt={creator.name}
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate font-semibold text-slate-900">
                    {creator.storeName || creator.name}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    {creator.publishedProducts} products
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-6">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-violet-700">
            From our customers
          </p>
          <h2 className="mt-1 text-2xl font-semibold text-slate-950">
            Made for people who make things
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {reviews.map((review) => (
            <article
              className="rounded-2xl border border-slate-200 bg-white p-5"
              key={review._id}
            >
              <div
                className="flex gap-1 text-amber-500"
                aria-label={`${review.rating} out of 5 stars`}
              >
                {Array.from({ length: 5 }, (_, index) => (
                  <Star
                    fill={index < review.rating ? "currentColor" : "none"}
                    key={index}
                    size={14}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="mt-3 line-clamp-4 text-sm leading-6 text-slate-600">
                “{review.comment}”
              </p>
              <p className="mt-4 font-semibold text-slate-900">
                {review.buyerName}
              </p>
              {review.verifiedPurchase && (
                <p className="mt-1 text-xs text-emerald-700">
                  Verified purchase
                </p>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-slate-950 px-6 py-10 text-white sm:px-10 lg:flex lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-violet-300">
              Share what you create
            </p>
            <h2 className="mt-2 text-2xl font-semibold">
              Turn your digital work into a storefront.
            </h2>
            <p className="mt-2 max-w-xl text-slate-300">
              Apply to sell on PixelMart and reach people looking for their next
              great resource.
            </p>
          </div>
          <Link
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-white px-5 font-semibold text-slate-950 hover:bg-violet-50 lg:mt-0"
            href="/become-a-seller"
          >
            Become a seller
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  )
}
