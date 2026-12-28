import { ContactForm } from "@/components/marketplace/contact-form"

export default function ContactPage() {
  return (
    <main className="mx-auto grid w-full max-w-6xl flex-1 gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
      <header>
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-violet-700">
          Contact
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-950">
          How can we help?
        </h1>
        <p className="mt-3 leading-7 text-slate-600">
          Send a message to the PixelMart team. Please do not include passwords,
          payment card details, or other sensitive information.
        </p>
      </header>
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <ContactForm />
      </section>
    </main>
  )
}
