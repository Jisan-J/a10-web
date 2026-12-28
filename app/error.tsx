"use client"

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <main className="mx-auto flex min-h-[50vh] w-full max-w-3xl flex-1 flex-col items-center justify-center px-4 py-16 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-violet-700">
        Something went wrong
      </p>
      <h1 className="mt-2 text-2xl font-semibold text-slate-950">
        PixelMart couldn&apos;t load this page
      </h1>
      <p className="mt-3 text-slate-600">
        {error.message ||
          "The request failed. Check your connection and try again."}
      </p>
      <button
        className="mt-5 rounded-lg bg-violet-700 px-5 py-2.5 font-semibold text-white hover:bg-violet-800"
        onClick={reset}
        type="button"
      >
        Try again
      </button>
    </main>
  )
}
