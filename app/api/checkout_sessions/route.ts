import { NextResponse } from "next/server"

import { getSingleEquipment } from "@/lib/api/equipments"
import { bdtToUsdCents } from "@/lib/checkout-pricing"
import { getSession } from "@/lib/core/server"
import { stripe } from "@/lib/stripe"

export async function POST(request: Request) {
  try {
    const userSession = await getSession()
    if (!userSession?.user?.email) {
      return NextResponse.json(
        { error: "Please sign in before booking equipment." },
        { status: 401 }
      )
    }

    const formData = await request.formData()
    const equipmentId = formData.get("equipmentId")
    const quantity = Number(formData.get("quantity"))

    if (typeof equipmentId !== "string" || !equipmentId) {
      return NextResponse.json(
        { error: "An equipment listing is required for checkout." },
        { status: 400 }
      )
    }

    const equipment = await getSingleEquipment(equipmentId)

    if (
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > equipment.availableQuantity
    ) {
      return NextResponse.json(
        { error: "Please provide an available equipment quantity." },
        { status: 400 }
      )
    }

    if (equipment.status !== "approved") {
      return NextResponse.json(
        { error: "This equipment is not currently available." },
        { status: 400 }
      )
    }

    const startDate = formData.get("startDate")
    const endDate = formData.get("endDate")
    const phone = formData.get("phone")
    const deliveryAddress = formData.get("deliveryAddress")
    const specialInstructions = formData.get("specialInstructions")

    if (
      typeof startDate !== "string" ||
      typeof endDate !== "string" ||
      typeof phone !== "string" ||
      typeof deliveryAddress !== "string" ||
      typeof specialInstructions !== "string" ||
      !startDate ||
      !endDate ||
      !phone ||
      !deliveryAddress ||
      phone.length > 500 ||
      deliveryAddress.length > 500 ||
      specialInstructions.length > 500
    ) {
      return NextResponse.json(
        { error: "Please provide valid booking details." },
        { status: 400 }
      )
    }

    const unitAmount = bdtToUsdCents(equipment.rentalPrice)
    if (unitAmount < 50) {
      return NextResponse.json(
        { error: "The converted rental price is below Stripe’s minimum charge." },
        { status: 400 }
      )
    }

    const origin = new URL(request.url).origin
    const session = await stripe.checkout.sessions.create({
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: `${equipment.name} rental`,
            },
            unit_amount: unitAmount,
          },
          quantity,
        },
      ],
      mode: "payment",
      customer_email: userSession.user.email,
      metadata: {
        equipmentId: equipment._id,
        quantity: String(quantity),
      },
      success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/checkout?canceled=true&equipmentId=${encodeURIComponent(equipment._id)}&quantity=${quantity}`,
      integration_identifier: "Grid_Gear",
    })

    return NextResponse.redirect(session.url as string, 303)
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Could not start checkout."

    return NextResponse.json({ error: message }, { status: 500 })
  }
}
