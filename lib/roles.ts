export type AppRole = "admin" | "seller" | "buyer"

export function getAppRole(role?: string | null): AppRole {
  if (role === "admin") {
    return "admin"
  }

  if (role === "seller" || role === "owner") {
    return "seller"
  }

  return "buyer"
}

export function getDashboardPath(role?: string | null) {
  if (role === "admin") {
    return "/dashboards/admin"
  }

  if (role === "owner" || role === "seller") {
    return "/dashboards/owner"
  }

  return "/dashboards/customer"
}
