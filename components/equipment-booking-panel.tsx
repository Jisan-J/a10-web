"use client"

import { useRouter } from "next/navigation"
import { ShoppingBag, ShieldCheck } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useSession } from "@/lib/auth-client"
import type { EquipmentDataType } from "@/lib/eqtype"

export function EquipmentBookingPanel({
  equipment,
}: {
  equipment: EquipmentDataType
}) {
  const router = useRouter()
  const { data: session, isPending } = useSession()
  const isAvailable =
    equipment.status === "approved" &&
    (equipment.availableQuantity === undefined ||
      equipment.availableQuantity > 0)

  const handleBuy = () => {
    if (isPending) return

    if (!session?.user) {
      router.push(
        `/login?callbackURL=${encodeURIComponent(`/equipment/${equipment._id}`)}`,
      )
      return
    }

    const checkoutParams = new URLSearchParams({
      equipmentId: equipment._id,
      quantity: "1",
    })
    router.push(`/checkout?${checkoutParams.toString()}`)
  }

  return (
    <Card className="equipment-booking-card lg:sticky lg:top-24 overflow-hidden rounded-2xl">
      <CardContent className="space-y-5 p-5 sm:p-6">
        <div>
          <p className="text-xs text-[#A1A1AA]">One-time purchase</p>
          <p className="mt-1 text-3xl font-extrabold text-[#d8b4fe]">
            ${(equipment.discountPrice ?? equipment.price).toFixed(2)}
          </p>
          {equipment.discountPrice !== null && (
            <p className="text-sm text-[#A1A1AA] line-through">
              ${equipment.price.toFixed(2)}
            </p>
          )}
        </div>

        <div className="equipment-booking-note flex items-start gap-2 rounded-xl p-3">
          <ShieldCheck
            size={17}
            className="mt-0.5 shrink-0 text-purple-300"
          />
          <p className="text-xs leading-5 text-purple-200">
            Buy securely with Stripe. Your purchase will be saved to your
            account after payment.
          </p>
        </div>

        <Button
          type="button"
          onClick={handleBuy}
          disabled={!isAvailable || isPending}
          className="equipment-request-button h-12 w-full rounded-xl font-bold text-white disabled:opacity-50"
        >
          <ShoppingBag size={17} className="mr-2" />
          Buy now
        </Button>
      </CardContent>
    </Card>
  )
}
