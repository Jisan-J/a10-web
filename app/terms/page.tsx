export default function TermsPage() {
  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-violet-700">
        Legal
      </p>
      <h1 className="mt-2 text-3xl font-semibold text-slate-950">
        Terms and conditions
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        Draft page — review and replace with the final terms before launch.
      </p>
      <div className="mt-7 space-y-6 rounded-2xl border border-slate-200 bg-white p-6 leading-7 text-slate-600 sm:p-8">
        <section>
          <h2 className="font-semibold text-slate-900">Marketplace accounts</h2>
          <p>
            Keep account credentials secure and provide accurate information
            when using PixelMart.
          </p>
        </section>
        <section>
          <h2 className="font-semibold text-slate-900">Digital products</h2>
          <p>
            Product access and licensing terms are provided by the product
            listing and verified order details.
          </p>
        </section>
        <section>
          <h2 className="font-semibold text-slate-900">Payments and support</h2>
          <p>
            Orders are created only after payment is confirmed by the payment
            provider. Contact support through the{" "}
            <a className="text-violet-700 underline" href="/contact">
              contact form
            </a>{" "}
            if you need help.
          </p>
        </section>
      </div>
    </main>
  )
}
