import { LockKeyhole } from "lucide-react"

import { CheckoutPaymentForm } from "@/components/checkout-payment-form"
import { getSingleEquipment } from "@/lib/api/equipments"
import { getSession } from "@/lib/core/server"
import type { EquipmentDataType } from "@/lib/eqtype"
import { redirect } from "next/navigation"

export default async function CheckoutPage({
    searchParams,
}: {
    searchParams: Promise<{
        canceled?: string | string[]
        equipmentId?: string | string[]
        quantity?: string | string[]
    }>
}) {
    const params = await searchParams
    const canceled = params.canceled
    const equipmentId = Array.isArray(params.equipmentId)
        ? params.equipmentId[0]
        : params.equipmentId

    if (!equipmentId) {
        redirect("/equipment")
    }

    const quantityValue = Array.isArray(params.quantity)
        ? params.quantity[0]
        : params.quantity
    const quantity = Number(quantityValue ?? 1)
    let equipment: EquipmentDataType | undefined
    let totalUsdCents = 0

    if (equipmentId) {
        if (!Number.isInteger(quantity) || quantity < 1) {
            throw new Error("Please provide a valid equipment quantity")
        }

        const fetchedEquipment: EquipmentDataType =
            await getSingleEquipment(equipmentId)
        const unitPrice =
            fetchedEquipment.discountPrice ?? fetchedEquipment.price

        if (
            fetchedEquipment.status !== "approved" ||
            (fetchedEquipment.availableQuantity !== undefined &&
                (!Number.isInteger(fetchedEquipment.availableQuantity) ||
                    quantity > fetchedEquipment.availableQuantity)) ||
            !Number.isFinite(unitPrice) ||
            unitPrice <= 0
        ) {
            throw new Error("This equipment is not available at the selected price or quantity.")
        }

        equipment = fetchedEquipment
        totalUsdCents = Math.round(unitPrice * 100) * quantity
    }

    if (canceled) {
        console.log(
            'Order canceled -- continue to shop around and check out when you\'re ready.'
        )
    }

    const session = await getSession();

    return (



        <main className="main flex flex-1 items-center justify-center px-4 [&]:[flex:1] [&]:[padding-block:43px_74px] [&.home]:[padding-top:26px] max-[680px]:[&]:[padding-block:28px_46px] max-[680px]:[&.home]:[padding-top:16px]">
            <section
                aria-labelledby="checkout-title"
                className="glass w-full max-w-md rounded-3xl p-6 sm:p-8 [&]:[border:1px_solid_#d9ceff2e] [&]:[border-radius:14px] [&]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff20,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f914,transparent_62%),linear-gradient(145deg,#282541b8_0%,#171725b8_54%,#121a27c2_100%)] [&]:[box-shadow:inset_0_1px_0_#ffffff16,0_16px_42px_#05061145] [&]:[backdrop-filter:blur(22px)_saturate(155%)] [&[data-slot=card]]:[padding-block:0] [&[data-slot=card]]:[gap:0] [&.padded[data-slot=card]]:[padding:clamp(16px,3vw,30px)] [&.info-card[data-slot=card]]:[padding:18px] [&.metric[data-slot=card]]:[padding:15px] [&.metric[data-slot=card]]:[gap:12px] [&.metric[data-slot=card]]:[flex-direction:row] [&.filters[data-slot=card]]:[padding:15px] [&.filters[data-slot=card]]:[gap:12px] [&.filters[data-slot=card]]:[display:grid] [&:not(.catalog-filter-card)]:[border-color:#e0d8ff3b] [&:not(.catalog-filter-card)]:[background:radial-gradient(125%_90%_at_0%_0%,#a56eff29,transparent_58%),radial-gradient(105%_90%_at_100%_100%,#e879f91c,transparent_62%),linear-gradient(145deg,#393253a8_0%,#202139a8_54%,#142333b8_100%)] [&:not(.catalog-filter-card)]:[box-shadow:inset_0_1px_0_#ffffff24,inset_0_-1px_0_#ffffff08,0_16px_42px_#05061150] [&:not(.catalog-filter-card)]:[backdrop-filter:blur(24px)_saturate(170%)] [&.category-card:hover]:[border-color:#bca2ff9c] [&.category-card:hover]:[background:radial-gradient(120%_90%_at_0%_0%,#b77bff42,transparent_58%),radial-gradient(100%_90%_at_100%_100%,#e879f925,transparent_62%),linear-gradient(145deg,#45365fb8,#1c263bb8)] [&.category-card]:[white-space:normal] [&.category-card]:[height:auto]"
            >
                <div className="mb-6 flex size-12 items-center justify-center rounded-xl border border-purple-300/20 bg-purple-500/15 text-purple-200">
                    <LockKeyhole aria-hidden="true" size={22} />
                </div>

                <h1 id="checkout-title" className="text-2xl font-bold text-white">
                    Secure checkout
                </h1>
                <p className="mt-2 text-sm text-[#A1A1AA]">
                    One-time purchase. Continue with Stripe to complete your payment.
                </p>

                <div className="my-7 flex items-center justify-between border-y border-white/10 py-5">
                    <span className="text-sm text-[#A1A1AA]">Purchase total</span>
                    <span className="text-3xl font-bold text-white">
                        ${(totalUsdCents / 100).toFixed(2)}
                    </span>
                </div>

                {equipment && (
                    <div className="mb-6 space-y-1 text-sm text-[#A1A1AA]">
                        <p className="font-semibold text-white">{equipment.name}</p>
                        <p>
                            ${(
                                (equipment.discountPrice ?? equipment.price) *
                                quantity
                            ).toFixed(2)}{" "}
                            ({quantity} {quantity === 1 ? "unit" : "units"})
                        </p>
                    </div>
                )}

                <CheckoutPaymentForm
                    equipmentId={equipment?._id}
                    quantity={quantity}
                    email={session?.user?.email ?? ""}
                />

                <p className="mt-4 text-center text-xs text-[#A1A1AA]">
                    Powered by Stripe · no recurring charges
                </p>
            </section>
        </main>



    )
}
