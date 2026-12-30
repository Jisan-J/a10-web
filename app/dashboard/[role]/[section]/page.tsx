import { notFound, redirect } from "next/navigation"

export default async function DashboardSectionPage({
  params,
}: {
  params: Promise<{ role: string; section: string }>
}) {
  const { role, section } = await params
  if (!["buyer", "seller", "admin"].includes(role)) {
    notFound()
  }

  const dashboardPath =
    role === "admin"
      ? "/dashboards/admin"
      : role === "seller"
        ? "/dashboards/owner"
        : "/dashboards/customer"

  if (section === "profile") {
    redirect("/profile")
  }

  redirect(dashboardPath)
}
