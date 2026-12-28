import { Download, MessageSquareText, ShoppingBag, Wallet } from "lucide-react"

import { getBuyerOverview } from "@/lib/api/marketplace"

export async function PixelmartBuyerOverview() {
  const overview = await getBuyerOverview()
  const metrics = [
    ["Total purchases", overview.totalPurchases, ShoppingBag],
    [
      "Amount spent",
      new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(overview.totalAmountSpent),
      Wallet,
    ],
    ["Downloadable products", overview.downloadableProducts, Download],
    ["My reviews", overview.totalReviews, MessageSquareText],
  ] as const

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map(([label, value, Icon]) => (
          <article
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            key={label}
          >
            <Icon className="size-5 text-violet-700" aria-hidden="true" />
            <p className="mt-4 text-sm text-slate-500">{label}</p>
            <p className="mt-1 text-2xl font-semibold text-slate-950">
              {value}
            </p>
          </article>
        ))}
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-lg font-semibold text-slate-900">
            Recent purchases
          </h2>
          {overview.recentPurchases.length > 0 ? (
            <div className="mt-4 divide-y divide-slate-100">
              {overview.recentPurchases.map((purchase) => (
                <div
                  className="flex flex-wrap justify-between gap-2 py-3 first:pt-0"
                  key={purchase.orderId}
                >
                  <div>
                    <p className="font-medium text-slate-900">
                      {purchase.productName}
                    </p>
                    <p className="text-xs text-slate-500">
                      Order {purchase.orderId} ·{" "}
                      {new Date(purchase.purchasedAt).toLocaleDateString()}
                    </p>
                  </div>
                  <p className="font-semibold text-slate-900">
                    ${purchase.amount.toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-4 text-sm text-slate-500">
              You haven&apos;t made a purchase yet.
            </p>
          )}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-lg font-semibold text-slate-900">
            Recently accessed downloads
          </h2>
          {overview.recentDownloads.length > 0 ? (
            <ul className="mt-4 divide-y divide-slate-100">
              {overview.recentDownloads.map((download, index) => (
                <li className="py-3 first:pt-0" key={`${download.productName}-${index}`}>
                  <p className="font-medium text-slate-900">
                    {download.productName}
                  </p>
                  <p className="text-xs text-slate-500">
                    {new Date(download.accessedAt).toLocaleDateString()}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-sm text-slate-500">
              Your recent downloads will appear here.
            </p>
          )}
        </section>
      </div>
    </div>
  )
}
