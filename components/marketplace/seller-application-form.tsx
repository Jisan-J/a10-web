"use client"

import Link from "next/link"
import { useEffect, useState } from "react"

import {
  getMySellerApplication,
  submitSellerApplication,
  type SellerApplication,
} from "@/lib/api/marketplace"
import { useSession } from "@/lib/auth-client"
import { getAppRole } from "@/lib/roles"

export function SellerApplicationForm() {
  const { data: session, isPending } = useSession()
  const [application, setApplication] = useState<SellerApplication | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")

  useEffect(() => {
    if (!session?.user) {
      return
    }

    getMySellerApplication()
      .then(setApplication)
      .catch((error: unknown) => {
        setErrorMessage(
          error instanceof Error
            ? error.message
            : "Could not load your seller application."
        )
      })
      .finally(() => setIsLoading(false))
  }, [session?.user])

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setErrorMessage("")
    setIsSubmitting(true)

    const formData = new FormData(event.currentTarget)

    try {
      const submittedApplication = await submitSellerApplication({
        storeName: String(formData.get("storeName") || "").trim(),
        storeDescription: String(
          formData.get("storeDescription") || ""
        ).trim(),
        contactInformation: String(
          formData.get("contactInformation") || ""
        ).trim(),
      })
      setApplication(submittedApplication)
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Could not submit your seller application."
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isPending || isLoading) {
    return <p className="text-slate-600">Loading your application…</p>
  }

  if (!session?.user) {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white p-7">
        <h2 className="text-xl font-semibold text-slate-900">
          Sign in to apply
        </h2>
        <p className="mt-2 text-slate-600">
          Seller applications are available to registered buyers.
        </p>
        <Link
          className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-violet-700 px-5 font-semibold text-white hover:bg-violet-800"
          href={`/login?callbackURL=${encodeURIComponent("/become-a-seller")}`}
        >
          Sign in
        </Link>
      </section>
    )
  }

  if (getAppRole(session.user.role) === "seller") {
    return (
      <section className="rounded-2xl border border-emerald-200 bg-emerald-50 p-7">
        <h2 className="text-xl font-semibold text-emerald-900">
          You already have a seller account
        </h2>
        <Link
          className="mt-4 inline-flex font-semibold text-emerald-800 underline"
          href="/dashboard/seller"
        >
          Open seller dashboard
        </Link>
      </section>
    )
  }

  if (application) {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white p-7">
        <p className="text-sm font-semibold uppercase tracking-wide text-violet-700">
          Seller application
        </p>
        <h2 className="mt-2 text-2xl font-semibold capitalize text-slate-900">
          {application.status}
        </h2>
        <p className="mt-2 text-slate-600">
          Application for {application.storeName}
        </p>
        {application.rejectionReason && (
          <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-800">
            {application.rejectionReason}
          </p>
        )}
      </section>
    )
  }

  return (
    <form
      className="grid gap-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
      onSubmit={handleSubmit}
    >
      <div>
        <h2 className="text-xl font-semibold text-slate-900">
          Tell us about your store
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Applications are reviewed before seller tools are enabled.
        </p>
      </div>
      <label className="grid gap-1.5 text-sm font-medium text-slate-700">
        Store name
        <input
          className="min-h-11 rounded-lg border border-slate-300 px-3"
          name="storeName"
          maxLength={100}
          required
        />
      </label>
      <label className="grid gap-1.5 text-sm font-medium text-slate-700">
        Store description
        <textarea
          className="min-h-28 rounded-lg border border-slate-300 px-3 py-2"
          name="storeDescription"
          maxLength={1000}
          required
        />
      </label>
      <label className="grid gap-1.5 text-sm font-medium text-slate-700">
        Contact information
        <input
          className="min-h-11 rounded-lg border border-slate-300 px-3"
          name="contactInformation"
          maxLength={300}
          required
        />
      </label>
      {errorMessage && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-800" role="alert">
          {errorMessage}
        </p>
      )}
      <button
        className="min-h-11 rounded-lg bg-violet-700 px-5 font-semibold text-white hover:bg-violet-800 disabled:opacity-60"
        disabled={isSubmitting}
        type="submit"
      >
        {isSubmitting ? "Submitting…" : "Submit application"}
      </button>
    </form>
  )
}
