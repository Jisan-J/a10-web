import { NextResponse } from "next/server"

import { getSingleEquipment } from "@/lib/api/equipments"
import { getSession } from "@/lib/core/server"
import { stripe } from "@/lib/stripe"

export async function POST(request: Request) {
  try {
    const userSession = await getSession()
    if (!userSession?.user?.id) {
      return NextResponse.json(
        { error: "Please sign in before booking equipment." },
        { status: 401 }
      )
    }

    const formData = await request.formData()
    const equipmentId = formData.get("equipmentId")
    const quantity = Number(formData.get("quantity"))
    const emailValue = formData.get("email")

    // The buyer confirms (or corrects) their email on the checkout page. It
    // falls back to the signed-in account email so older clients keep working.
    const customerEmail = (
      typeof emailValue === "string" && emailValue.trim()
        ? emailValue.trim()
        : (userSession.user.email ?? "")
    ).trim()

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)) {
      return NextResponse.json(
        { error: "Please provide a valid email address for this purchase." },
        { status: 400 }
      )
    }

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
      (equipment.availableQuantity !== undefined &&
        (!Number.isInteger(equipment.availableQuantity) ||
          quantity > equipment.availableQuantity))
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

    const unitAmount = Math.round(
      (equipment.discountPrice ?? equipment.price) * 100
    )
    if (!Number.isFinite(unitAmount) || unitAmount < 50) {
      return NextResponse.json(
        { error: "The equipment price is below Stripe’s minimum charge." },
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
      customer_email: customerEmail,
      // Stripe's payment record keeps its own email fields: without this the
      // Dashboard payment and the receipt show no email at all.
      payment_intent_data: {
        receipt_email: customerEmail,
      },
      metadata: {
        equipmentId: equipment._id,
        equipmentName: equipment.name,
        equipmentCategory: equipment.category,
        quantity: String(quantity),
        customerId: userSession.user.id,
        customerName: userSession.user.name || "",
        customerEmail,
        customerImage: userSession.user.image || "",
        ownerName: equipment.seller.name,
        ownerEmail: equipment.seller.email,
        ownerImage: equipment.seller.image || "",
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
