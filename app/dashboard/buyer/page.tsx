import { connection } from "next/server"

import { DashboardShell } from "@/components/marketplace/dashboard-shell"
import { PixelmartBuyerOverview } from "@/components/dashboards/pixelmart-buyer-overview"

export default async function BuyerDashboardPage() {
  await connection()

  return (
    <DashboardShell role="buyer" active="Overview">
      <PixelmartBuyerOverview />
    </DashboardShell>
  )
}
