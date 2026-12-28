"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { AlertCircle, ArrowRight, Check, Home, LoaderCircle } from "lucide-react"

import {
  isPendingBookingDetails,
  PENDING_BOOKING_STORAGE_KEY,
} from "@/lib/checkout-booking"

function CheckoutActions() {
  return (
    <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
      <Link
        href="/"
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-purple-200/20 bg-white/5 px-5 font-semibold text-purple-50 transition hover:border-purple-200/40 hover:bg-white/10"
      >
        <Home className="size-4" aria-hidden="true" />
        Back to home
      </Link>
      <Link
        href="/dashboards/customer/"
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-purple-300/30 bg-gradient-to-r from-violet-600 to-fuchsia-600 px-5 font-bold text-white shadow-[inset_0_1px_0_#ffffff30,0_8px_24px_#7545c54a] transition hover:brightness-110"
      >
        View my rentals
        <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </div>
  )
}

export function CheckoutSuccessMessage({
  sessionId,
  requiresBooking,
  customerEmail,
}: {
  sessionId: string
  requiresBooking: boolean
  customerEmail?: string | null
}) {
  const confirmedSession = useRef<string | null>(null)
  const [status, setStatus] = useState<"pending" | "complete" | "error">(
    requiresBooking ? "pending" : "complete",
  )
  const [errorMessage, setErrorMessage] = useState("")

  useEffect(() => {
    if (!requiresBooking || confirmedSession.current === sessionId) return
    confirmedSession.current = sessionId

    const confirmBooking = async () => {
      const savedDetails = sessionStorage.getItem(PENDING_BOOKING_STORAGE_KEY)

      if (!savedDetails) {
        throw new Error(
          "Payment succeeded, but the saved booking details could not be found.",
        )
      }

      let booking: unknown
      try {
        booking = JSON.parse(savedDetails)
      } catch (error) {
        console.error("Could not read the pending booking details", error)
        throw new Error("The saved booking details could not be read.")
      }

      if (!isPendingBookingDetails(booking)) {
        throw new Error("The saved booking details are incomplete.")
      }

      const response = await fetch("/api/checkout_sessions/confirm", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ sessionId, booking }),
      })
      const result: unknown = await response.json()

      if (!response.ok) {
        const message =
          typeof result === "object" &&
          result !== null &&
          "error" in result &&
          typeof result.error === "string"
            ? result.error
            : "Could not confirm the booking."
        throw new Error(message)
      }

      sessionStorage.removeItem(PENDING_BOOKING_STORAGE_KEY)
      setStatus("complete")
    }

    void confirmBooking().catch((error: unknown) => {
      console.error("Booking confirmation failed after payment", error)
      setErrorMessage(
        error instanceof Error ? error.message : "Could not confirm booking.",
      )
      setStatus("error")
    })
  }, [requiresBooking, sessionId])

  if (status === "pending") {
    return (
      <main className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6">
        <section
          id="success"
          className="w-full max-w-xl rounded-3xl border border-purple-200/15 bg-[radial-gradient(ellipse_at_50%_0%,#a855f720,transparent_60%),linear-gradient(145deg,#282541e8_0%,#171725f2_55%,#121a27f2_100%)] p-8 text-center shadow-[inset_0_1px_0_#ffffff18,0_24px_70px_#03040d70] backdrop-blur-2xl sm:p-12"
          aria-live="polite"
        >
          <LoaderCircle
            className="mx-auto mb-5 size-12 animate-spin text-violet-300"
            aria-hidden="true"
          />
          <h1 className="text-2xl font-bold text-white sm:text-3xl">
            Confirming your rental
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#c8c4d8] sm:text-base">
            Your payment was received. We&apos;re finishing the booking now.
          </p>
        </section>
      </main>
    )
  }

  if (status === "error") {
    return (
      <main className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6">
        <section
          id="success"
          className="w-full max-w-xl rounded-3xl border border-amber-200/20 bg-[radial-gradient(ellipse_at_50%_0%,#f59e0b18,transparent_60%),linear-gradient(145deg,#282541e8_0%,#171725f2_55%,#121a27f2_100%)] p-8 text-center shadow-[inset_0_1px_0_#ffffff18,0_24px_70px_#03040d70] backdrop-blur-2xl sm:p-12"
          role="alert"
        >
          <span className="mx-auto mb-5 grid size-16 place-items-center rounded-full border border-amber-200/25 bg-amber-400/10 text-amber-200">
            <AlertCircle className="size-8" aria-hidden="true" />
          </span>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-amber-200">
            Payment received
          </p>
          <h1 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
            Your booking needs attention
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#c8c4d8] sm:text-base">
            {errorMessage}
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#c8c4d8] sm:text-base">
            Your payment succeeded, but we couldn&apos;t finish confirming the
            rental. Please contact support so we can help.
          </p>
          <CheckoutActions />
        </section>
      </main>
    )
  }

  return (
    <main className="flex flex-1 items-center justify-center px-4 py-12 sm:px-6">
      <section
        id="success"
        className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-emerald-200/20 bg-[radial-gradient(ellipse_at_50%_0%,#34d39920,transparent_58%),linear-gradient(145deg,#282541e8_0%,#171725f2_55%,#121a27f2_100%)] p-8 text-center shadow-[inset_0_1px_0_#ffffff20,0_24px_70px_#03040d80] backdrop-blur-2xl sm:p-12"
        aria-labelledby="checkout-success-title"
      >
        <span className="mx-auto mb-6 grid size-20 place-items-center rounded-full border border-emerald-200/25 bg-emerald-300/10 text-emerald-200 shadow-[0_0_36px_#34d39920]">
          <Check className="size-9" strokeWidth={2.5} aria-hidden="true" />
        </span>
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-200">
          Payment successful
        </p>
        <h1
          id="checkout-success-title"
          className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl"
        >
          You&apos;re all set!
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-[#d3cfe0] sm:text-base">
          Your rental is confirmed.{" "}
          {customerEmail ? (
            <>
              We&apos;ll send the confirmation details to{" "}
              <span className="font-semibold text-white">{customerEmail}</span>.
            </>
          ) : (
            "You can review your rental details from your rentals page."
          )}
        </p>
        <CheckoutActions />
        <p className="mt-6 text-xs text-[#a9a4bb]">
          Need help?{" "}
          <a
            className="font-semibold text-violet-200 underline decoration-violet-200/40 underline-offset-4 transition hover:text-white"
            href="mailto:orders@example.com"
          >
            Contact our support team
          </a>
        </p>
      </section>
    </main>
  )
}
