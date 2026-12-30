"use client"

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

type EquipmentCount = {
  category: string
  count: number
}

type StatusCount = {
  status: string
  count: number
}

export function GearGridOverviewCharts({
  equipmentByCategory,
  equipmentByStatus,
}: {
  equipmentByCategory: EquipmentCount[]
  equipmentByStatus: StatusCount[]
}) {
  return (
    <div className="grid gap-5 xl:grid-cols-2">
      <section className="glass rounded-2xl p-5">
        <h2 className="text-lg font-semibold">Equipment by category</h2>
        <p className="muted mt-1 text-sm">
          Approved and pending equipment listings
        </p>
        <div className="mt-4 h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={equipmentByCategory}>
              <CartesianGrid stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="category" tick={{ fontSize: 12 }} />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="count" name="Listings" fill="#6756c8" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="glass rounded-2xl p-5">
        <h2 className="text-lg font-semibold">Equipment review status</h2>
        <p className="muted mt-1 text-sm">
          Listing counts from the backend
        </p>
        <div className="mt-4 h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={equipmentByStatus}>
              <CartesianGrid stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="status" tick={{ fontSize: 12 }} />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="count" name="Listings" fill="#168b98" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  )
}
