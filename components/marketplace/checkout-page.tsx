"use client"

import Link from "next/link"
import { useState, useSyncExternalStore } from "react"
import { LockKeyhole } from "lucide-react"

import { useSession } from "@/lib/auth-client"
import { createCheckoutSession } from "@/lib/api/marketplace"
import {
  getCartSnapshot,
  getServerCartSnapshot,
  parseCart,
  subscribeToCart,
  type CartItem,
} from "@/lib/cart"
import { getAppRole } from "@/lib/roles"

export function MarketplaceCheckoutPage() {
  const cartSnapshot = useSyncExternalStore(
    subscribeToCart,
    getCartSnapshot,
    getServerCartSnapshot
  )
  const [checkoutError, setCheckoutError] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { data: session, isPending } = useSession()

  let items: CartItem[] = []
  let loadError = ""
  try {
    items = parseCart(cartSnapshot)
  } catch {
    loadError = "Your saved cart could not be read."
  }

  const subtotal = items.reduce(
    (total, item) => total + item.unitPrice * item.quantity,
    0
  )

  const startCheckout = async () => {
    setCheckoutError("")
    setIsSubmitting(true)

    try {
      const { url } = await createCheckoutSession(
        items.map(({ productId, quantity }) => ({ productId, quantity }))
      )
      const checkoutUrl = new URL(url)

      if (
        checkoutUrl.protocol !== "https:" ||
        checkoutUrl.hostname !== "checkout.stripe.com"
      ) {
        throw new Error("The checkout service returned an invalid payment URL.")
      }

      window.location.assign(checkoutUrl.toString())
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Could not start checkout."
      setCheckoutError(message)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isPending) {
    return (
      <main className="mx-auto grid min-h-[50vh] w-full max-w-xl flex-1 place-items-center px-4">
        <p className="text-slate-600">Checking your account…</p>
      </main>
    )
  }

  if (!session?.user || getAppRole(session.user.role) !== "buyer") {
    return (
      <main className="mx-auto flex min-h-[50vh] w-full max-w-xl flex-1 flex-col items-center justify-center px-4 py-12 text-center">
        <h1 className="text-2xl font-semibold text-slate-900">
          Sign in with a buyer account
        </h1>
        <p className="mt-2 text-slate-600">
          You need a buyer account to complete a product purchase.
        </p>
        <Link
          className="mt-5 rounded-lg bg-violet-700 px-5 py-2.5 font-semibold text-white hover:bg-violet-800"
          href={`/login?callbackURL=${encodeURIComponent("/checkout")}`}
        >
          Sign in
        </Link>
      </main>
    )
  }

  return (
    <main className="mx-auto flex w-full max-w-xl flex-1 items-center px-4 py-12">
      <section className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="grid size-11 place-items-center rounded-xl bg-violet-50 text-violet-700">
          <LockKeyhole size={21} aria-hidden="true" />
        </div>
        <h1 className="mt-4 text-2xl font-semibold text-slate-950">
          Secure checkout
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Your final amount and product status will be verified by the payment
          service before a purchase is created.
        </p>

        {loadError ? (
          <p className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-800">
            {loadError}
          </p>
        ) : items.length === 0 ? (
          <div className="mt-5 rounded-lg bg-slate-50 p-4 text-sm text-slate-600">
            Your cart is empty.{" "}
            <Link className="font-semibold text-violet-700" href="/products">
              Browse products
            </Link>
          </div>
        ) : (
          <>
            <div className="my-6 space-y-3 border-y border-slate-100 py-5">
              {items.map((item) => (
                <div
                  className="flex justify-between gap-4 text-sm"
                  key={item.productId}
                >
                  <span className="text-slate-600">
                    {item.name} × {item.quantity}
                  </span>
                  <span className="font-medium text-slate-900">
                    ${(item.unitPrice * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
              <div className="flex justify-between border-t border-slate-100 pt-3 font-semibold text-slate-900">
                <span>Estimated total</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
            </div>

            {checkoutError && (
              <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-800">
                {checkoutError}
              </p>
            )}
            <button
              className="min-h-12 w-full rounded-xl bg-violet-700 px-5 font-semibold text-white hover:bg-violet-800 disabled:cursor-not-allowed disabled:opacity-60"
              disabled={isSubmitting || Boolean(loadError)}
              onClick={startCheckout}
              type="button"
            >
              {isSubmitting ? "Connecting to Stripe…" : "Continue to payment"}
            </button>
          </>
        )}
      </section>
    </main>
  )
}
