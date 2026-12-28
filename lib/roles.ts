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
  return `/dashboard/${getAppRole(role)}`
}
