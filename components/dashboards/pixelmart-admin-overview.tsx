import { Activity, CircleDollarSign, ClipboardList, Package, Users } from "lucide-react"

import { getAdminOverview } from "@/lib/api/marketplace"
import { PixelmartOverviewCharts } from "./pixelmart-overview-charts"

export async function PixelmartAdminOverview() {
  const overview = await getAdminOverview()
  const metrics = [
    {
      label: "Total users",
      value: overview.totalUsers.toLocaleString(),
      icon: Users,
      tone: "text-violet-700 bg-violet-50",
    },
    {
      label: "Sellers",
      value: overview.totalSellers.toLocaleString(),
      icon: Users,
      tone: "text-cyan-700 bg-cyan-50",
    },
    {
      label: "Buyers",
      value: overview.totalBuyers.toLocaleString(),
      icon: Users,
      tone: "text-blue-700 bg-blue-50",
    },
    {
      label: "Total products",
      value: overview.totalProducts.toLocaleString(),
      icon: Package,
      tone: "text-fuchsia-700 bg-fuchsia-50",
    },
    {
      label: "Pending approvals",
      value: overview.pendingApprovals.toLocaleString(),
      icon: Activity,
      tone: "text-amber-700 bg-amber-50",
    },
    {
      label: "Total orders",
      value: overview.totalOrders.toLocaleString(),
      icon: ClipboardList,
      tone: "text-teal-700 bg-teal-50",
    },
    {
      label: "Verified gross revenue",
      value: new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
      }).format(overview.grossRevenue),
      icon: CircleDollarSign,
      tone: "text-emerald-700 bg-emerald-50",
    },
  ]

  return (
    <div className="space-y-5">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-violet-700">
          PixelMart
        </p>
        <h2 className="mt-1 text-2xl font-semibold text-slate-900">
          Marketplace overview
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Platform activity and verified marketplace performance
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map(({ label, value, icon: Icon, tone }) => (
          <div
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            key={label}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-slate-500">{label}</p>
                <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
                  {value}
                </p>
              </div>
              <span className={`grid size-10 place-items-center rounded-xl ${tone}`}>
                <Icon className="size-5" aria-hidden="true" />
              </span>
            </div>
          </div>
        ))}
      </div>

      <PixelmartOverviewCharts
        monthlySales={overview.monthlySales}
        userRegistrations={overview.userRegistrations}
        categoryDistribution={overview.categoryDistribution}
      />
    </div>
  )
}
