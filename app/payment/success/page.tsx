import Link from "next/link"
import { getCheckoutStatus } from "@/lib/api/marketplace"

export default async function PaymentSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string | string[] }>
}) {
  const params = await searchParams
  const sessionId = Array.isArray(params.session_id)
    ? params.session_id[0]
    : params.session_id

  if (!sessionId) {
    return (
      <main className="mx-auto flex min-h-[50vh] w-full max-w-3xl flex-1 flex-col items-center justify-center px-4 py-12 text-center">
        <h1 className="text-2xl font-semibold text-slate-950">
          Payment status unavailable
        </h1>
        <p className="mt-2 text-slate-600">
          No payment session was provided, so this page cannot confirm an
          order.
        </p>
        <Link className="mt-5 font-semibold text-violet-700 underline" href="/products">
          Return to products
        </Link>
      </main>
    )
  }

  const checkout = await getCheckoutStatus(sessionId)
  const isPaid = checkout.status === "paid"

  return (
    <main className="mx-auto flex min-h-[55vh] w-full max-w-3xl flex-1 flex-col items-center justify-center px-4 py-12 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-emerald-700">
        {isPaid ? "Payment verified" : "Payment processing"}
      </p>
      <h1 className="mt-2 text-3xl font-semibold text-slate-950">
        {isPaid ? "Thank you for your purchase" : "We’re checking your payment"}
      </h1>
      <p className="mt-3 text-slate-600">
        {checkout.message ||
          (isPaid
            ? "Your order has been confirmed."
            : "Your order will appear after the payment provider confirms it.")}
      </p>
      {isPaid && checkout.orderId && (
        <p className="mt-3 text-sm text-slate-500">
          Order ID: {checkout.orderId}
        </p>
      )}
      <Link
        className="mt-6 rounded-lg bg-violet-700 px-5 py-2.5 font-semibold text-white hover:bg-violet-800"
        href={isPaid ? "/dashboard/buyer/purchases" : "/"}
      >
        {isPaid ? "View purchases" : "Continue browsing"}
      </Link>
    </main>
  )
}
