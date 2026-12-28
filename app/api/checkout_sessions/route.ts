import { NextResponse } from 'next/server'

import { stripe } from '../../../lib/stripe'
import { getSession } from '@/lib/core/server';
import { getSingleEquipment } from '@/lib/api/equipments'
import { bdtToUsdCents } from '@/lib/checkout-pricing'

export async function POST(request: Request) {

    const userSession = await getSession();
  try {
    const origin = new URL(request.url).origin
    const formData = await request.formData()
    const equipmentId = formData.get('equipmentId')
    const quantityValue = formData.get('quantity')
    let cancelUrl = `${origin}/checkout?canceled=true`
    let checkoutMetadata: Record<string, string> = {}

    let lineItems = [
      {
        price_data: {
          currency: 'usd',
          product_data: {
            name: 'GearGrid payment',
          },
          unit_amount: 5000,
        },
        quantity: 1,
      },
    ]

    if (typeof equipmentId === 'string' && equipmentId) {
      const equipment = await getSingleEquipment(equipmentId)
      const quantity = Number(quantityValue)

      if (
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > equipment.availableQuantity
      ) {
        return NextResponse.json(
          { error: 'Please provide an available equipment quantity.' },
          { status: 400 }
        )
      }

      if (equipment.status !== 'approved') {
        return NextResponse.json(
          { error: 'This equipment is not currently available.' },
          { status: 400 }
        )
      }

      const unitAmount = bdtToUsdCents(equipment.rentalPrice)
      const startDate = formData.get('startDate')
      const endDate = formData.get('endDate')
      const phone = formData.get('phone')
      const deliveryAddress = formData.get('deliveryAddress')
      const specialInstructions = formData.get('specialInstructions')

      if (
        typeof startDate !== 'string' ||
        typeof endDate !== 'string' ||
        typeof phone !== 'string' ||
        typeof deliveryAddress !== 'string' ||
        typeof specialInstructions !== 'string' ||
        !startDate ||
        !endDate ||
        !phone ||
        !deliveryAddress ||
        phone.length > 500 ||
        deliveryAddress.length > 500 ||
        specialInstructions.length > 500
      ) {
        return NextResponse.json(
          { error: 'Please provide valid booking details.' },
          { status: 400 }
        )
      }

      if (unitAmount < 50) {
        return NextResponse.json(
          { error: 'The converted rental price is below Stripe’s minimum charge.' },
          { status: 400 }
        )
      }

      lineItems = [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: `${equipment.name} rental`,
            },
            unit_amount: unitAmount,
          },
          quantity,
        },
      ]
      cancelUrl = `${origin}/checkout?canceled=true&equipmentId=${encodeURIComponent(equipment._id)}&quantity=${quantity}`
      checkoutMetadata = {
        equipmentId: equipment._id,
        quantity: String(quantity),
      }
    }

    // Create Checkout Sessions from body params.
    const session = await stripe.checkout.sessions.create({
      line_items: lineItems,
      mode: 'payment',
      customer_email: userSession?.user.email,
      metadata: checkoutMetadata,
      success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: cancelUrl,
      // Provide a name (for example, hosted_web_0001) to label this Checkout integration and measure its conversion independently
      integration_identifier: 'Grid_Gear',
    });
    return NextResponse.redirect(session.url as string, 303)
  } catch (err) {
    const error = err instanceof Error? err: new Error(String(err));

    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }
}
