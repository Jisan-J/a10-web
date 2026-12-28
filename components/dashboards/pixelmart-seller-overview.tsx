import {
  BadgeCheck,
  CircleDollarSign,
  Clock3,
  Package,
  Star,
  XCircle,
} from "lucide-react"

import { getSellerOverview } from "@/lib/api/marketplace"
import { PixelmartSellerCharts } from "./pixelmart-overview-charts"

export async function PixelmartSellerOverview() {
  const overview = await getSellerOverview()
  const metrics = [
    ["Total products", overview.totalProducts, Package],
    ["Approved", overview.approvedProducts, BadgeCheck],
    ["Pending review", overview.pendingProducts, Clock3],
    ["Rejected", overview.rejectedProducts, XCircle],
    ["Total sales", overview.totalSales, Package],
    [
      "Estimated earnings",
      new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(overview.estimatedEarnings),
      CircleDollarSign,
    ],
    ["Average rating", overview.averageRating.toFixed(1), Star],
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
      <PixelmartSellerCharts
        monthlySales={overview.monthlySales}
        monthlyEarnings={overview.monthlyEarnings}
        bestSellingProducts={overview.bestSellingProducts}
      />
    </div>
  )
}
