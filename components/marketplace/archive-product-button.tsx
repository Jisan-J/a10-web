"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

import { archiveSellerProduct } from "@/lib/api/marketplace"

export function ArchiveProductButton({ productId }: { productId: string }) {
  const router = useRouter()
  const [isArchiving, setIsArchiving] = useState(false)

  const handleArchive = async () => {
    if (!window.confirm("Archive this product?")) {
      return
    }

    setIsArchiving(true)
    try {
      await archiveSellerProduct(productId)
      toast.success("Product archived.")
      router.refresh()
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not archive product."
      )
    } finally {
      setIsArchiving(false)
    }
  }

  return (
    <button
      className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-60"
      disabled={isArchiving}
      onClick={handleArchive}
      type="button"
    >
      {isArchiving ? "Archiving…" : "Archive"}
    </button>
  )
}
