"use client"

import { useRouter } from "next/navigation"
import { ShoppingBag, ShieldCheck, ArrowRight, Mail } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useSession } from "@/lib/auth-client"
import type { EquipmentDataType } from "@/lib/eqtype"
import Link from "next/link"
import { Badge } from "./ui/badge"
import Image from "next/image"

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
        <div className="px-4">

                                <h2 className="text-lg font-bold text-white p-4">
                                    Seller Information
                                </h2>

                                <div className="equipment-detail-tile flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl p-4">

                                    <div className="flex items-center gap-3 min-w-0">

                                        <div className="relative w-12 h-12 rounded-full overflow-hidden border border-purple-400/30 shrink-0">
                                            <Image
                                                src={equipment?.seller?.image}
                                                alt={equipment?.seller?.name}
                                                fill
                                                sizes="48px"
                                                className="object-cover"
                                            />
                                        </div>

                                        <div className="min-w-0 space-y-1">

                                            <p className="font-bold text-white truncate">
                                                {equipment?.seller?.name}
                                            </p>

                                            <p className="text-xs text-[#A1A1AA] flex items-center gap-1.5 truncate">
                                                <Mail size={13} />
                                                {equipment?.seller?.email}
                                            </p>
                                        </div>

                                    </div>

                                    <div className="flex w-full flex-col items-start gap-2 sm:w-auto sm:items-end">
                                        <Badge className="bg-purple-500/10 text-purple-300 border border-purple-400/20 w-fit">
                                            <ShieldCheck size={13} className="mr-1" />
                                            Product Owner
                                        </Badge>

                                        <Button
                                            asChild
                                            size="sm"
                                            className="equipment-request-button rounded-lg text-white"
                                        >
                                            <Link
                                                href={`/equipment?ownerEmail=${encodeURIComponent(
                                                    equipment.owner?.email ??
                                                        equipment.seller.email,
                                                )}&ownerName=${encodeURIComponent(
                                                    equipment.owner?.name ??
                                                        equipment.seller.storeName ??
                                                        equipment.seller.name,
                                                )}`}
                                            >
                                                View all equipment
                                                <ArrowRight size={15} className="ml-1" />
                                            </Link>
                                        </Button>
                                    </div>

                                </div>

                            </div>
    </Card>
  )
}
