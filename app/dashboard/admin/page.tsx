import { connection } from "next/server"

import { DashboardShell } from "@/components/marketplace/dashboard-shell"
import { PixelmartAdminOverview } from "@/components/dashboards/pixelmart-admin-overview"

export default async function AdminDashboardPage() {
  await connection()

  return (
    <DashboardShell role="admin" active="Overview">
      <PixelmartAdminOverview />
    </DashboardShell>
  )
}
