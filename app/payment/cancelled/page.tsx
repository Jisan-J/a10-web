import Link from "next/link"

export default function PaymentCancelledPage() {
  return (
    <main className="mx-auto flex min-h-[55vh] w-full max-w-3xl flex-1 flex-col items-center justify-center px-4 py-12 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-amber-700">
        Rental checkout cancelled
      </p>
      <h1 className="mt-2 text-3xl font-semibold text-slate-950">
        Your equipment is still available
      </h1>
      <p className="mt-3 text-slate-600">
        No payment was confirmed. You can return to the equipment listing.
      </p>
      <Link
        className="mt-6 rounded-lg bg-violet-700 px-5 py-2.5 font-semibold text-white hover:bg-violet-800"
        href="/equipment"
      >
        Browse equipment
      </Link>
    </main>
  )
}
