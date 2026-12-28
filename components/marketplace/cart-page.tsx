"use client"

import Image from "next/image"
import Link from "next/link"
import { useState, useSyncExternalStore } from "react"

import { getAppRole } from "@/lib/roles"
import { useSession } from "@/lib/auth-client"
import {
  getCartSnapshot,
  getServerCartSnapshot,
  parseCart,
  saveCart,
  subscribeToCart,
  type CartItem,
} from "@/lib/cart"

export function CartPage() {
  const cartSnapshot = useSyncExternalStore(
    subscribeToCart,
    getCartSnapshot,
    getServerCartSnapshot
  )
  const [storageError, setStorageError] = useState("")
  const { data: session, isPending } = useSession()

  let items: CartItem[] = []
  let loadError = ""
  try {
    items = parseCart(cartSnapshot)
  } catch {
    loadError = "Your saved cart could not be read."
  }

  const removeItem = (productId: string) => {
    const updatedItems = items.filter((item) => item.productId !== productId)
    try {
      saveCart(updatedItems)
      setStorageError("")
    } catch (error) {
      console.error("Could not update the saved PixelMart cart", error)
      setStorageError("Your cart could not be updated. Check browser storage.")
    }
  }

  const estimatedTotal = items.reduce(
    (total, item) => total + item.unitPrice * item.quantity,
    0
  )

  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-7">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-violet-700">
          PixelMart
        </p>
        <h1 className="mt-1 text-3xl font-semibold text-slate-950">Your cart</h1>
      </header>

      {loadError ? (
        <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-800">
          {loadError} Please clear your browser&apos;s PixelMart cart data and try
          again.
        </p>
      ) : storageError ? (
        <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-800">
          {storageError}
        </p>
      ) : items.length === 0 ? (
        <section className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <h2 className="text-xl font-semibold text-slate-900">
            Your cart is empty
          </h2>
          <p className="mt-2 text-slate-600">
            Browse the marketplace and add a digital product to get started.
          </p>
          <Link
            className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-violet-700 px-5 font-semibold text-white hover:bg-violet-800"
            href="/products"
          >
            Explore products
          </Link>
        </section>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <section className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-5">
            {items.map((item) => (
              <article
                className="flex flex-wrap items-center gap-4 py-5"
                key={item.productId}
              >
                <div className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                  <Image
                    src={item.thumbnail}
                    alt={item.name}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <Link
                    className="font-semibold text-slate-900 hover:text-violet-700"
                    href={`/products/${encodeURIComponent(item.slug)}`}
                  >
                    {item.name}
                  </Link>
                  <p className="mt-1 text-sm text-slate-500">
                    One-time digital purchase
                  </p>
                </div>
                <p className="font-semibold text-slate-900">
                  ${item.unitPrice.toFixed(2)}
                </p>
                <button
                  className="rounded-lg px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-50"
                  onClick={() => removeItem(item.productId)}
                  type="button"
                >
                  Remove
                </button>
              </article>
            ))}
          </section>

          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="text-lg font-semibold text-slate-900">
              Order summary
            </h2>
            <div className="mt-4 flex justify-between border-t border-slate-100 pt-4 text-sm">
              <span className="text-slate-600">Estimated subtotal</span>
              <span className="font-semibold text-slate-900">
                ${estimatedTotal.toFixed(2)}
              </span>
            </div>
            <p className="mt-3 text-xs leading-5 text-slate-500">
              Final prices and product availability are verified by the
              marketplace before payment.
            </p>
            {isPending ? (
              <div className="mt-5 h-11 animate-pulse rounded-lg bg-slate-100" />
            ) : session?.user && getAppRole(session.user.role) === "buyer" ? (
              <Link
                className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-violet-700 px-4 font-semibold text-white hover:bg-violet-800"
                href="/checkout"
              >
                Continue to checkout
              </Link>
            ) : (
              <Link
                className="mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-violet-700 px-4 font-semibold text-white hover:bg-violet-800"
                href={`/login?callbackURL=${encodeURIComponent("/checkout")}`}
              >
                Sign in to purchase
              </Link>
            )}
          </aside>
        </div>
      )}
    </main>
  )
}
