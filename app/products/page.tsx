import Link from "next/link"

import {
  getProductCategories,
  getProducts,
  type ProductFilters,
} from "@/lib/api/marketplace"
import { ProductCard } from "@/components/marketplace/product-card"
import { ProductFiltersForm } from "@/components/marketplace/product-filters"

type SearchParams = Record<string, string | string[] | undefined>

function firstValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value
}

function pageHref(searchParams: SearchParams, page: number) {
  const query = new URLSearchParams()

  for (const [key, value] of Object.entries(searchParams)) {
    const item = firstValue(value)
    if (item && key !== "page") {
      query.set(key, item)
    }
  }

  query.set("page", String(page))
  return `/products?${query.toString()}`
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>
}) {
  const params = await searchParams
  const filters: ProductFilters = {
    search: firstValue(params.search),
    category: firstValue(params.category),
    minPrice: firstValue(params.minPrice),
    maxPrice: firstValue(params.maxPrice),
    rating: firstValue(params.rating),
    fileType: firstValue(params.fileType),
    sort: firstValue(params.sort) || "recent",
    page: firstValue(params.page) || "1",
    pageSize: "12",
  }

  const [result, categories] = await Promise.all([
    getProducts(filters),
    getProductCategories(),
  ])

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-7">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-violet-700">
          Digital assets
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">
          Explore products
        </h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          Discover templates, creative assets, and tools from independent
          creators.
        </p>
      </header>

      <ProductFiltersForm categories={categories} filters={filters} />

      <div className="mb-5 mt-8 flex items-center justify-between gap-3">
        <p className="text-sm text-slate-600">
          <strong className="text-slate-900">{result.totalResults}</strong>{" "}
          products found
        </p>
        <p className="text-sm text-slate-500">
          Page {result.currentPage} of {result.totalPages}
        </p>
      </div>

      {result.products.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {result.products.map((product) => (
            <ProductCard
              key={product._id ?? product.slug}
              product={product}
            />
          ))}
        </div>
      ) : (
        <section className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center">
          <h2 className="text-xl font-semibold text-slate-900">
            No matching products
          </h2>
          <p className="mt-2 text-slate-600">
            Try changing your search or clearing one of the filters.
          </p>
        </section>
      )}

      {result.totalPages > 1 && (
        <nav
          className="mt-8 flex items-center justify-center gap-3"
          aria-label="Product pages"
        >
          {result.currentPage > 1 && (
            <Link
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              href={pageHref(params, result.currentPage - 1)}
            >
              Previous
            </Link>
          )}
          <span className="text-sm text-slate-600">
            Page {result.currentPage} of {result.totalPages}
          </span>
          {result.currentPage < result.totalPages && (
            <Link
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
              href={pageHref(params, result.currentPage + 1)}
            >
              Next
            </Link>
          )}
        </nav>
      )}
    </main>
  )
}
