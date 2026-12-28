export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-violet-700">
        Legal
      </p>
      <h1 className="mt-2 text-3xl font-semibold text-slate-950">
        Privacy policy
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        Draft page — review and replace with the final policy before launch.
      </p>
      <div className="mt-7 space-y-6 rounded-2xl border border-slate-200 bg-white p-6 leading-7 text-slate-600 sm:p-8">
        <section>
          <h2 className="font-semibold text-slate-900">Information we use</h2>
          <p>
            PixelMart uses account, product, order, and support information to
            operate the marketplace and provide requested services. Do not
            submit information that is not needed for those purposes.
          </p>
        </section>
        <section>
          <h2 className="font-semibold text-slate-900">Payments</h2>
          <p>
            Payment processing is handled by the configured payment provider.
            PixelMart should not store full payment card details.
          </p>
        </section>
        <section>
          <h2 className="font-semibold text-slate-900">Questions</h2>
          <p>
            Use the <a className="text-violet-700 underline" href="/contact">contact form</a>{" "}
            for privacy-related questions.
          </p>
        </section>
      </div>
    </main>
  )
}
