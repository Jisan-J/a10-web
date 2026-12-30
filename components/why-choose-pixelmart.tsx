import { Download, FileSearch, ShieldCheck, Store } from "lucide-react"
import type { LucideIcon } from "lucide-react"

type Reason = {
  icon: LucideIcon
  title: string
  copy: string
}

const reasons: Reason[] = [
  {
    icon: ShieldCheck,
    title: "Secure purchases",
    copy: "Checkout is protected with encrypted payment processing, so your card details and your orders stay private.",
  },
  {
    icon: Download,
    title: "Instant downloads",
    copy: "Payment clears and your files are ready right away. No shipping, no waiting, available from any device.",
  },
  {
    icon: Store,
    title: "Creator-friendly selling tools",
    copy: "Publish products, track sales and earnings, and manage your whole store from one simple dashboard.",
  },
  {
    icon: FileSearch,
    title: "Transparent product information",
    copy: "See pricing, ratings, file details, and real customer reviews before you spend a single cent.",
  },
]

export default function WhyChoosePixelMart() {
  return (
    <section className="mt-12" aria-labelledby="why-pixelmart-title">
      <div className="mb-5">
        <p className="eyebrow">Built for buyers and creators</p>
        <h2 id="why-pixelmart-title" className="text-2xl font-bold">
          Why choose PixelMart
        </h2>
        <p className="muted mt-1 max-w-2xl text-sm">
          Everything you need to buy digital work with confidence, and to sell
          your own.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {reasons.map(({ icon: Icon, title, copy }) => (
          <article
            key={title}
            className="glass flex flex-col gap-3 rounded-2xl border p-5"
          >
            <span className="icon-tile grid size-11 shrink-0 place-items-center rounded-xl border">
              <Icon size={20} aria-hidden="true" />
            </span>

            <h3 className="text-base font-bold">{title}</h3>
            <p className="muted text-sm leading-relaxed">{copy}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
