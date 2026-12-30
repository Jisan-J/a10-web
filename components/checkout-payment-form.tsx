"use client"

export function CheckoutPaymentForm({
  equipmentId,
  quantity,
}: {
  equipmentId?: string
  quantity: number
}) {
  return (
    <form action="/api/checkout_sessions" method="POST">
      {equipmentId && (
        <>
          <input type="hidden" name="equipmentId" value={equipmentId} />
          <input type="hidden" name="quantity" value={quantity} />
        </>
      )}

      <button
        type="submit"
        className="h-12 w-full rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 font-bold text-white hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
      >
        Continue to secure payment
      </button>
    </form>
  )
}
