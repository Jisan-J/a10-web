export default function Loading() {
  return (
    <main
      className="mx-auto w-full max-w-7xl flex-1 animate-pulse px-4 py-10 sm:px-6 lg:px-8"
      aria-busy="true"
    >
      <div className="mb-7 h-9 max-w-sm rounded-lg bg-slate-200" />
      <div className="mb-6 h-24 rounded-2xl bg-slate-200" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, index) => (
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white" key={index}>
            <div className="aspect-[4/3] bg-slate-200" />
            <div className="space-y-3 p-4">
              <div className="h-5 rounded bg-slate-200" />
              <div className="h-4 rounded bg-slate-100" />
              <div className="h-10 rounded bg-slate-100" />
            </div>
          </div>
        ))}
      </div>
    </main>
  )
}
