import Link from "next/link"

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[55vh] w-full max-w-3xl flex-1 flex-col items-center justify-center px-4 py-16 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-violet-700">
        404
      </p>
      <h1 className="mt-2 text-3xl font-semibold text-slate-950">
        This page isn&apos;t available
      </h1>
      <p className="mt-3 text-slate-600">
        The link may be incorrect, or the page may have been moved.
      </p>
      <Link
        className="mt-5 rounded-lg bg-violet-700 px-5 py-2.5 font-semibold text-white hover:bg-violet-800"
        href="/"
      >
        Go to PixelMart
      </Link>
    </main>
  )
}
