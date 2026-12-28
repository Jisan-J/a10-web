import Link from "next/link"
import type { ReactNode } from "react"

import type { AppRole } from "@/lib/roles"

const navigation: Record<AppRole, [string, string][]> = {
  buyer: [
    ["Overview", "/dashboard/buyer"],
    ["My Purchases", "/dashboard/buyer/purchases"],
    ["My Reviews", "/dashboard/buyer/reviews"],
    ["Profile", "/dashboard/buyer/profile"],
  ],
  seller: [
    ["Overview", "/dashboard/seller"],
    ["Add Product", "/dashboard/seller/products/new"],
    ["My Products", "/dashboard/seller/products"],
    ["Sales", "/dashboard/seller/sales"],
    ["Earnings", "/dashboard/seller/earnings"],
    ["Reviews", "/dashboard/seller/reviews"],
    ["Profile", "/dashboard/seller/profile"],
  ],
  admin: [
    ["Overview", "/dashboard/admin"],
    ["Users", "/dashboard/admin/users"],
    ["Seller Applications", "/dashboard/admin/seller-applications"],
    ["Products", "/dashboard/admin/products"],
    ["Orders", "/dashboard/admin/orders"],
    ["Payments", "/dashboard/admin/payments"],
    ["Reviews", "/dashboard/admin/reviews"],
  ],
}

export function DashboardShell({
  role,
  active,
  children,
}: {
  role: AppRole
  active: string
  children: ReactNode
}) {
  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-7 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-violet-700">
            PixelMart {role} dashboard
          </p>
          <h1 className="mt-1 text-3xl font-semibold capitalize text-slate-950">
            {active}
          </h1>
        </div>
        <Link
          className="text-sm font-semibold text-violet-700 hover:text-violet-900"
          href="/products"
        >
          Back to marketplace
        </Link>
      </header>

      <div className="grid items-start gap-5 lg:grid-cols-[220px_minmax(0,1fr)]">
        <nav
          className="flex gap-2 overflow-x-auto rounded-2xl border border-slate-200 bg-white p-2 lg:sticky lg:top-24 lg:grid lg:overflow-visible"
          aria-label={`${role} dashboard`}
        >
          {navigation[role].map(([label, href]) => (
            <Link
              aria-current={label === active ? "page" : undefined}
              className={`shrink-0 rounded-xl px-3 py-2.5 text-sm font-medium ${
                label === active
                  ? "bg-violet-50 text-violet-800"
                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              }`}
              href={href}
              key={href}
            >
              {label}
            </Link>
          ))}
        </nav>
        <section className="min-w-0">{children}</section>
      </div>
    </main>
  )
}
