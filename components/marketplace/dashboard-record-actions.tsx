"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

import {
  removeMarketplaceReview,
  reviewMarketplaceProduct,
  reviewSellerApplication,
  updateAdminUser,
  type DashboardRecord,
} from "@/lib/api/marketplace"
import type { AppRole } from "@/lib/roles"

export function DashboardRecordActions({
  role,
  section,
  record,
}: {
  role: AppRole
  section: string
  record: DashboardRecord
}) {
  const router = useRouter()
  const [isSaving, setIsSaving] = useState(false)
  const id = typeof record._id === "string" ? record._id : ""
  const status = String(record.status || record.accountStatus || "")

  const runAction = async (
    action: () => Promise<{ message: string }>,
    successMessage: string
  ) => {
    setIsSaving(true)
    try {
      const result = await action()
      toast.success(result.message || successMessage)
      router.refresh()
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Action failed.")
    } finally {
      setIsSaving(false)
    }
  }

  const getRequiredReason = (action: string) => {
    const reason = window.prompt(`${action} reason (required):`)?.trim()
    if (!reason) {
      toast.error("A moderation reason is required.")
      return null
    }

    return reason
  }

  if (!id || role !== "admin") {
    return null
  }

  if (section === "users") {
    const isBlocked =
      record.isBlocked === true || record.accountStatus === "blocked"

    return (
      <div className="flex min-w-44 flex-col gap-2">
        <select
          aria-label={`Change role for ${String(record.name || "user")}`}
          className="min-h-9 rounded-lg border border-slate-300 bg-white px-2 text-xs"
          defaultValue={String(record.role || "buyer")}
          disabled={isSaving}
          onChange={(event) => {
            const nextRole = event.currentTarget.value
            if (
              nextRole === "admin" ||
              nextRole === "seller" ||
              nextRole === "buyer"
            ) {
              void runAction(
                () => updateAdminUser(id, { role: nextRole }),
                "User role updated."
              )
            }
          }}
        >
          <option value="buyer">Buyer</option>
          <option value="seller">Seller</option>
          <option value="admin">Admin</option>
        </select>
        <button
          className="rounded-lg border border-slate-300 px-2 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-60"
          disabled={isSaving}
          onClick={() =>
            void runAction(
              () => updateAdminUser(id, { blocked: !isBlocked }),
              isBlocked ? "User unblocked." : "User blocked."
            )
          }
          type="button"
        >
          {isBlocked ? "Unblock" : "Block"}
        </button>
      </div>
    )
  }

  if (section === "seller-applications" && status === "pending") {
    return (
      <div className="flex gap-2">
        <button
          className="rounded-lg bg-emerald-700 px-2 py-1.5 text-xs font-semibold text-white disabled:opacity-60"
          disabled={isSaving}
          onClick={() =>
            void runAction(
              () => reviewSellerApplication(id, { decision: "approve" }),
              "Application approved."
            )
          }
          type="button"
        >
          Approve
        </button>
        <button
          className="rounded-lg bg-red-700 px-2 py-1.5 text-xs font-semibold text-white disabled:opacity-60"
          disabled={isSaving}
          onClick={() => {
            const reason = getRequiredReason("Rejection")
            if (reason) {
              void runAction(
                () => reviewSellerApplication(id, { decision: "reject", reason }),
                "Application rejected."
              )
            }
          }}
          type="button"
        >
          Reject
        </button>
      </div>
    )
  }

  if (section === "products" && status === "pending") {
    return (
      <div className="flex gap-2">
        <button
          className="rounded-lg bg-emerald-700 px-2 py-1.5 text-xs font-semibold text-white disabled:opacity-60"
          disabled={isSaving}
          onClick={() =>
            void runAction(
              () => reviewMarketplaceProduct(id, { decision: "approve" }),
              "Product approved."
            )
          }
          type="button"
        >
          Approve
        </button>
        <button
          className="rounded-lg bg-red-700 px-2 py-1.5 text-xs font-semibold text-white disabled:opacity-60"
          disabled={isSaving}
          onClick={() => {
            const reason = getRequiredReason("Rejection")
            if (reason) {
              void runAction(
                () => reviewMarketplaceProduct(id, { decision: "reject", reason }),
                "Product rejected."
              )
            }
          }}
          type="button"
        >
          Reject
        </button>
      </div>
    )
  }

  if (section === "reviews") {
    return (
      <button
        className="rounded-lg border border-red-200 px-2 py-1.5 text-xs font-medium text-red-700 hover:bg-red-50 disabled:opacity-60"
        disabled={isSaving}
        onClick={() => {
          const reason = getRequiredReason("Moderation")
          if (reason) {
            void runAction(
              () => removeMarketplaceReview(id, reason),
              "Review removed."
            )
          }
        }}
        type="button"
      >
        Remove
      </button>
    )
  }

  return null
}
