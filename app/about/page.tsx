export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-14 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-violet-700">
        About PixelMart
      </p>
      <h1 className="mt-2 text-3xl font-semibold text-slate-950">
        A marketplace for useful digital work
      </h1>
      <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
        PixelMart brings together independent creators and people looking for
        ready-to-use digital products, templates, and creative resources.
      </p>
      <section className="mt-9 grid gap-4 sm:grid-cols-3">
        {[
          ["Discover", "Explore approved products across creative categories."],
          ["Create", "Find resources that help move your projects forward."],
          ["Share", "Apply to sell and build a store for your digital work."],
        ].map(([title, copy]) => (
          <article
            className="rounded-2xl border border-slate-200 bg-white p-5"
            key={title}
          >
            <h2 className="font-semibold text-slate-900">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{copy}</p>
          </article>
        ))}
      </section>
    </main>
  )
}
