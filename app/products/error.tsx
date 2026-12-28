"use client"

export default function ProductsError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <main className="mx-auto flex min-h-[50vh] w-full max-w-3xl flex-1 flex-col items-center justify-center px-4 py-16 text-center">
      <h1 className="text-2xl font-semibold text-slate-900">
        Products couldn&apos;t be loaded
      </h1>
      <p className="mt-2 text-slate-600">
        {error.message ||
          "The marketplace service is temporarily unavailable. Please try again."}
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
