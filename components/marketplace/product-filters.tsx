import Link from "next/link"
import type { ProductCategory, ProductFilters } from "@/lib/api/marketplace"

export function ProductFiltersForm({
  categories,
  filters,
}: {
  categories: ProductCategory[]
  filters: ProductFilters
}) {
  return (
    <form
      action="/products"
      method="get"
      className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-4"
    >
      <label className="grid gap-1.5 text-sm font-medium text-slate-700 sm:col-span-2 lg:col-span-4">
        Search products
        <input
          className="min-h-11 rounded-lg border border-slate-300 px-3 font-normal outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
          type="search"
          name="search"
          defaultValue={filters.search}
          placeholder="Search products, creators, software, or tags"
        />
      </label>

      <label className="grid gap-1.5 text-sm font-medium text-slate-700">
        Category
        <select
          className="min-h-11 rounded-lg border border-slate-300 bg-white px-3 font-normal outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
          name="category"
          defaultValue={filters.category || ""}
        >
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category._id ?? category.slug} value={category.name}>
              {category.name}
            </option>
          ))}
        </select>
      </label>

      <label className="grid gap-1.5 text-sm font-medium text-slate-700">
        File type
        <input
          className="min-h-11 rounded-lg border border-slate-300 px-3 font-normal outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
          type="text"
          name="fileType"
          defaultValue={filters.fileType}
          placeholder="ZIP, PDF, FIG"
        />
      </label>

      <label className="grid gap-1.5 text-sm font-medium text-slate-700">
        Minimum price
        <input
          className="min-h-11 rounded-lg border border-slate-300 px-3 font-normal outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
          type="number"
          name="minPrice"
          min="0"
          step="0.01"
          defaultValue={filters.minPrice}
        />
      </label>

      <label className="grid gap-1.5 text-sm font-medium text-slate-700">
        Maximum price
        <input
          className="min-h-11 rounded-lg border border-slate-300 px-3 font-normal outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
          type="number"
          name="maxPrice"
          min="0"
          step="0.01"
          defaultValue={filters.maxPrice}
        />
      </label>

      <label className="grid gap-1.5 text-sm font-medium text-slate-700">
        Minimum rating
        <select
          className="min-h-11 rounded-lg border border-slate-300 bg-white px-3 font-normal outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
          name="rating"
          defaultValue={filters.rating || ""}
        >
          <option value="">Any rating</option>
          <option value="4">4+ stars</option>
          <option value="3">3+ stars</option>
          <option value="2">2+ stars</option>
        </select>
      </label>

      <label className="grid gap-1.5 text-sm font-medium text-slate-700">
        Sort by
        <select
          className="min-h-11 rounded-lg border border-slate-300 bg-white px-3 font-normal outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
          name="sort"
          defaultValue={filters.sort || "recent"}
        >
          <option value="recent">Recently added</option>
          <option value="price_asc">Price: low to high</option>
          <option value="price_desc">Price: high to low</option>
          <option value="best_selling">Best selling</option>
        </select>
      </label>

      <div className="flex items-end gap-2 sm:col-span-2 lg:col-span-4">
        <button
          className="min-h-11 rounded-lg bg-violet-700 px-5 font-semibold text-white hover:bg-violet-800"
          type="submit"
        >
          Apply filters
        </button>
        <Link
          className="inline-flex min-h-11 items-center rounded-lg border border-slate-300 px-4 font-medium text-slate-700 hover:bg-slate-50"
          href="/products"
        >
          Clear
        </Link>
      </div>
    </form>
  )
}
