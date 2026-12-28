import { SellerApplicationForm } from "@/components/marketplace/seller-application-form"

export default function BecomeSellerPage() {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
      <header className="mb-7">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-violet-700">
          Creator program
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-950">
          Become a seller
        </h1>
        <p className="mt-3 leading-7 text-slate-600">
          Apply to open a PixelMart store and sell your digital products.
          Seller tools become available after an admin approves your
          application.
        </p>
      </header>
      <SellerApplicationForm />
    </main>
  )
}
