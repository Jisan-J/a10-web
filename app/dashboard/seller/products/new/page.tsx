import { connection } from "next/server"

import { DashboardShell } from "@/components/marketplace/dashboard-shell"
import { SellerProductForm } from "@/components/marketplace/seller-product-form"
import { getProductCategories } from "@/lib/api/marketplace"

export default async function NewSellerProductPage() {
  await connection()

  const categories = await getProductCategories()

  return (
    <DashboardShell role="seller" active="Add Product">
      <SellerProductForm categories={categories} />
    </DashboardShell>
  )
}
