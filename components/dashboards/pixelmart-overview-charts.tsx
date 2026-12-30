"use client"

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

import type {
  AdminOverviewData,
  SellerOverviewData,
} from "@/lib/api/marketplace"

const tooltipStyle = {
  backgroundColor: "#fff",
  border: "1px solid #e2e8f0",
  borderRadius: "12px",
  boxShadow: "0 12px 30px rgb(15 23 42 / 12%)",
  color: "#1e293b",
}

export function PixelmartOverviewCharts({
  monthlySales,
  userRegistrations,
  categoryDistribution,
}: Pick<
  AdminOverviewData,
  "monthlySales" | "userRegistrations" | "categoryDistribution"
>) {
  return (
    <div className="grid gap-5 xl:grid-cols-2">
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-slate-900">
            Monthly sales and revenue
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Verified orders and revenue over time
          </p>
        </div>
        {monthlySales.length > 0 ? (
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={monthlySales}
                margin={{ top: 8, right: 12, bottom: 0, left: 0 }}
              >
                <defs>
                  <linearGradient id="salesFill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#7057d9" stopOpacity={0.22} />
                    <stop offset="95%" stopColor="#7057d9" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient
                    id="revenueFill"
                    x1="0"
                    x2="0"
                    y1="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#16a394" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#16a394" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#e9edf5" vertical={false} />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "#64748b", fontSize: 12 }}
                />
                <YAxis
                  yAxisId="orders"
                  allowDecimals={false}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "#64748b", fontSize: 12 }}
                />
                <YAxis
                  yAxisId="revenue"
                  orientation="right"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "#64748b", fontSize: 12 }}
                />
                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(value, name) =>
                    name === "Revenue"
                      ? [`$${Number(value).toLocaleString()}`, name]
                      : [value, name]
                  }
                />
                <Area
                  yAxisId="orders"
                  type="monotone"
                  dataKey="sales"
                  name="Orders"
                  stroke="#7057d9"
                  strokeWidth={2}
                  fill="url(#salesFill)"
                />
                <Area
                  yAxisId="revenue"
                  type="monotone"
                  dataKey="revenue"
                  name="Revenue"
                  stroke="#16a394"
                  strokeWidth={2}
                  fill="url(#revenueFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <p className="grid h-[300px] place-items-center text-sm text-slate-500">
            No verified order history is available.
          </p>
        )}
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-slate-900">
            User registrations
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            New users registered each month
          </p>
        </div>
        {userRegistrations.length > 0 ? (
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={userRegistrations}
                margin={{ top: 8, right: 12, bottom: 0, left: 0 }}
              >
                <CartesianGrid stroke="#e9edf5" vertical={false} />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "#64748b", fontSize: 12 }}
                />
                <YAxis
                  allowDecimals={false}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "#64748b", fontSize: 12 }}
                />
                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(value) => [`${value} users`, "Registrations"]}
                />
                <Bar
                  dataKey="users"
                  fill="#16a394"
                  radius={[7, 7, 0, 0]}
                  maxBarSize={38}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <p className="grid h-[300px] place-items-center text-sm text-slate-500">
            No registration history is available.
          </p>
        )}
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-slate-900">
            Product category distribution
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Approved catalog products by category
          </p>
        </div>
        {categoryDistribution.length > 0 ? (
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={categoryDistribution}
                layout="vertical"
                margin={{ top: 4, right: 20, bottom: 4, left: 8 }}
              >
                <CartesianGrid stroke="#e9edf5" horizontal={false} />
                <XAxis
                  type="number"
                  allowDecimals={false}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "#64748b", fontSize: 12 }}
                />
                <YAxis
                  type="category"
                  dataKey="category"
                  width={180}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "#475569", fontSize: 12 }}
                />
                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(value) => [`${value} products`, "Products"]}
                />
                <Bar
                  dataKey="products"
                  fill="#7057d9"
                  radius={[0, 7, 7, 0]}
                  maxBarSize={30}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <p className="grid h-[300px] place-items-center text-sm text-slate-500">
            No category statistics are available.
          </p>
        )}
      </section>
    </div>
  )
}

type RentalBookingChartsProps = Pick<
  SellerOverviewData,
  "monthlySales" | "monthlyEarnings" | "bestSellingProducts"
> & {
  audience?: "owner" | "customer"
}

export function RentalBookingCharts({
  monthlySales,
  monthlyEarnings,
  bestSellingProducts,
  audience = "owner",
}: RentalBookingChartsProps) {
  const isCustomer = audience === "customer"

  return (
    <div className="mb-5 grid gap-5 xl:grid-cols-2">
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">
          {isCustomer ? "My monthly rentals" : "Monthly bookings"}
        </h2>
        {monthlySales.length > 0 ? (
          <div className="mt-4 h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlySales}>
                <CartesianGrid stroke="#e9edf5" vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <YAxis allowDecimals={false} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(value) => [`${value}`, "Bookings"]}
                />
                <Bar
                  dataKey="sales"
                  fill="#7057d9"
                  radius={[7, 7, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <p className="grid h-[280px] place-items-center text-sm text-slate-500">
            No paid booking history is available.
          </p>
        )}
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">
          {isCustomer ? "My rental spending" : "Monthly earnings"}
        </h2>
        {monthlyEarnings.length > 0 ? (
          <div className="mt-4 h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyEarnings}>
                <defs>
                  <linearGradient id="earningsFill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#16a394" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#16a394" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#e9edf5" vertical={false} />
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(value) => [
                    `৳${Number(value).toLocaleString()}`,
                    isCustomer ? "Spending" : "Earnings",
                  ]}
                />
                <Area
                  dataKey="earnings"
                  type="monotone"
                  stroke="#16a394"
                  strokeWidth={2}
                  fill="url(#earningsFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <p className="grid h-[280px] place-items-center text-sm text-slate-500">
            {isCustomer
              ? "No paid rental history is available."
              : "No paid booking history is available."}
          </p>
        )}
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
        <h2 className="text-lg font-semibold text-slate-900">
          {isCustomer ? "My most rented equipment" : "Most rented equipment"}
        </h2>
        {bestSellingProducts.length > 0 ? (
          <div className="mt-4 h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={bestSellingProducts}
                layout="vertical"
                margin={{ left: 8, right: 16 }}
              >
                <CartesianGrid stroke="#e9edf5" horizontal={false} />
                <XAxis type="number" allowDecimals={false} />
                <YAxis type="category" dataKey="name" width={220} />
                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(value) => [`${value}`, "Units rented"]}
                />
                <Bar dataKey="sales" fill="#7057d9" radius={[0, 7, 7, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <p className="py-12 text-center text-sm text-slate-500">
            No paid booking history is available.
          </p>
        )}
      </section>
    </div>
  )
}

export function PixelmartSellerCharts(
  props: Pick<
    SellerOverviewData,
    "monthlySales" | "monthlyEarnings" | "bestSellingProducts"
  >
) {
  return <RentalBookingCharts {...props} audience="owner" />
}
