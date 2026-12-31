"use client"

export function CheckoutPaymentForm({
  equipmentId,
  quantity,
  email,
}: {
  equipmentId?: string
  quantity: number
  email?: string
}) {
  return (
    <form action="/api/checkout_sessions" method="POST">
      {equipmentId && (
        <>
          <input type="hidden" name="equipmentId" value={equipmentId} />
          <input type="hidden" name="quantity" value={quantity} />
        </>
      )}

      <label
        className="mb-2 block text-xs tracking-wider text-[#A1A1AA] uppercase"
        htmlFor="checkout-email"
      >
        Email for this purchase
      </label>
      <input
        id="checkout-email"
        name="email"
        type="email"
        required
        autoComplete="email"
        defaultValue={email ?? ""}
        placeholder="you@example.com"
        className="mb-4 h-12 w-full rounded-xl border border-purple-200/20 bg-black/30 px-4 text-sm text-white placeholder:text-[#6b6880] focus:border-purple-300/50 focus:outline-none"
      />

      <button
        type="submit"
        className="h-12 w-full rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 font-bold text-white hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Continue to secure payment
      </button>
    </form>
  )
}
