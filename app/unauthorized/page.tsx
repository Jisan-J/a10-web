import Link from "next/link"

export default function UnauthorizedPage() {
  return (
    <main className="mx-auto flex min-h-[50vh] w-full max-w-3xl flex-1 flex-col items-center justify-center px-4 py-12 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-violet-700">
        Access restricted
      </p>
      <h1 className="mt-2 text-3xl font-semibold text-slate-950">
        You don&apos;t have access to this page
      </h1>
      <p className="mt-3 text-slate-600">
        Sign in with an account that has permission, or return to the
        marketplace.
      </p>
      <Link
        className="mt-5 rounded-lg bg-violet-700 px-5 py-2.5 font-semibold text-white hover:bg-violet-800"
        href="/"
      >
        Return home
      </Link>
    </main>
  )
}
