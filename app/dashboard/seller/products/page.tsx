import Link from "next/link"

import { ArchiveProductButton } from "@/components/marketplace/archive-product-button"
import { DashboardShell } from "@/components/marketplace/dashboard-shell"
import { getSellerProducts } from "@/lib/api/marketplace"

export default async function SellerProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[] }>
}) {
  const params = await searchParams
  const page = Array.isArray(params.page) ? params.page[0] : params.page
  const products = await getSellerProducts(page || "1", "12")

  return (
    <DashboardShell role="seller" active="My Products">
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 p-5">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Your products
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {products.totalResults} listings
            </p>
          </div>
          <Link
            className="rounded-lg bg-violet-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-800"
            href="/dashboard/seller/products/new"
          >
            Add product
          </Link>
        </div>

        {products.products.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] text-left text-sm">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-4 py-3 font-medium">Product</th>
                  <th className="px-4 py-3 font-medium">Price</th>
                  <th className="px-4 py-3 font-medium">Sales</th>
                  <th className="px-4 py-3 font-medium">Rating</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Created</th>
                  <th className="px-4 py-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {products.products.map((product) => (
                  <tr key={product._id ?? product.slug}>
                    <td className="px-4 py-3">
                      <p className="font-medium text-slate-900">
                        {product.name}
                      </p>
                      <p className="text-xs text-slate-500">
                        {product.category}
                      </p>
                      {product.rejectionReason && (
                        <p className="mt-1 text-xs text-red-700">
                          Reason: {product.rejectionReason}
                        </p>
                      )}
                    </td>
                    <td className="px-4 py-3 text-slate-700">
                      ${(product.discountPrice ?? product.price).toFixed(2)}
                    </td>
                    <td className="px-4 py-3 text-slate-700">
                      {product.totalSales}
                    </td>
                    <td className="px-4 py-3 text-slate-700">
                      {product.rating.toFixed(1)}
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium capitalize text-slate-700">
                        {product.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-600">
                      {new Date(product.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3">
                      {product.status !== "archived" &&
                        product._id && (
                          <ArchiveProductButton productId={product._id} />
                        )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="p-10 text-center text-slate-500">
            You haven&apos;t listed any products yet.
          </p>
        )}

        {products.totalPages > 1 && (
          <div className="flex items-center justify-between border-t border-slate-200 p-4 text-sm">
            {products.currentPage > 1 ? (
              <Link
                className="font-medium text-violet-700"
                href={`/dashboard/seller/products?page=${products.currentPage - 1}`}
              >
                Previous
              </Link>
            ) : (
              <span />
            )}
            <span className="text-slate-600">
              Page {products.currentPage} of {products.totalPages}
            </span>
            {products.currentPage < products.totalPages ? (
              <Link
                className="font-medium text-violet-700"
                href={`/dashboard/seller/products?page=${products.currentPage + 1}`}
              >
                Next
              </Link>
            ) : (
              <span />
            )}
          </div>
        )}
      </section>
    </DashboardShell>
  )
}
