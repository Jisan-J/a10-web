import { notFound, redirect } from "next/navigation"

import { DashboardShell } from "@/components/marketplace/dashboard-shell"
import { DashboardRecords } from "@/components/marketplace/dashboard-records"
import { getDashboardRecords } from "@/lib/api/marketplace"
import type { AppRole } from "@/lib/roles"

const allowedSections: Record<AppRole, string[]> = {
  buyer: ["purchases", "reviews", "profile"],
  seller: ["sales", "earnings", "reviews", "profile"],
  admin: [
    "users",
    "seller-applications",
    "products",
    "orders",
    "payments",
    "reviews",
  ],
}

const roleTitles: Record<string, AppRole> = {
  buyer: "buyer",
  seller: "seller",
  admin: "admin",
}

export default async function DashboardSectionPage({
  params,
  searchParams,
}: {
  params: Promise<{ role: string; section: string }>
  searchParams: Promise<{
    page?: string | string[]
    search?: string | string[]
    status?: string | string[]
  }>
}) {
  const [{ role: roleParam, section }, query] = await Promise.all([
    params,
    searchParams,
  ])
  const role = roleTitles[roleParam]

  if (!role || !allowedSections[role].includes(section)) {
    notFound()
  }

  if (section === "profile") {
    redirect("/profile")
  }

  const page = Array.isArray(query.page) ? query.page[0] : query.page
  const search = Array.isArray(query.search) ? query.search[0] : query.search
  const status = Array.isArray(query.status) ? query.status[0] : query.status
  const records = await getDashboardRecords(
    role,
    section,
    page || "1",
    search || "",
    status || ""
  )
  const active = section
    .split("-")
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ")

  return (
    <DashboardShell role={role} active={active}>
      <DashboardRecords
        role={role}
        section={section}
        records={records}
        search={search || ""}
        status={status || ""}
      />
    </DashboardShell>
  )
}
