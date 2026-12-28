"use client"

import { useState } from "react"
import type { FormEvent } from "react"

import {
  isPendingBookingDetails,
  PENDING_BOOKING_STORAGE_KEY,
} from "@/lib/checkout-booking"

export function CheckoutPaymentForm({
  equipmentId,
  quantity,
}: {
  equipmentId?: string
  quantity: number
}) {
  const [missingBooking, setMissingBooking] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    if (!equipmentId) return

    const storedBooking = sessionStorage.getItem(PENDING_BOOKING_STORAGE_KEY)

    if (!storedBooking) {
      event.preventDefault()
      setMissingBooking(true)
      return
    }

    let parsedBooking: unknown
    try {
      parsedBooking = JSON.parse(storedBooking)
    } catch (error) {
      console.error("Could not read the pending booking details", error)
      event.preventDefault()
      setMissingBooking(true)
      return
    }

    if (!isPendingBookingDetails(parsedBooking)) {
      event.preventDefault()
      setMissingBooking(true)
      return
    }

    for (const [name, value] of Object.entries(parsedBooking)) {
      const input = event.currentTarget.elements.namedItem(name)
      if (input instanceof HTMLInputElement) {
        input.value = value
      }
    }
    setMissingBooking(false)
  }

  return (
    <form
      action="/api/checkout_sessions"
      method="POST"
      onSubmit={handleSubmit}
    >
      {equipmentId && (
        <>
          <input type="hidden" name="equipmentId" value={equipmentId} />
          <input type="hidden" name="quantity" value={quantity} />
          <input type="hidden" name="startDate" />
          <input type="hidden" name="endDate" />
          <input type="hidden" name="phone" />
          <input type="hidden" name="deliveryAddress" />
          <input type="hidden" name="specialInstructions" />
        </>
      )}

      {equipmentId && missingBooking && (
        <p role="alert" className="mb-3 text-sm text-red-300">
          Booking details are missing. Return to the equipment page and try
          again.
        </p>
      )}

      <button
        type="submit"
        className="h-12 w-full rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 font-bold text-white hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Pay now
      </button>
    </form>
  )
}
