import { connection } from "next/server"

import { DashboardShell } from "@/components/marketplace/dashboard-shell"
import { PixelmartSellerOverview } from "@/components/dashboards/pixelmart-seller-overview"

export default async function SellerDashboardPage() {
  await connection()

  return (
    <DashboardShell role="seller" active="Overview">
      <PixelmartSellerOverview />
    </DashboardShell>
  )
}
