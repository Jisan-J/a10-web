"use client"

import { useState } from "react"
import type { FormEvent } from "react"

import { submitContactMessage } from "@/lib/api/marketplace"

export function ContactForm() {
  const [message, setMessage] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setMessage("")
    setIsSubmitting(true)
    const formData = new FormData(event.currentTarget)

    try {
      const result = await submitContactMessage({
        name: String(formData.get("name") || "").trim(),
        email: String(formData.get("email") || "").trim(),
        message: String(formData.get("message") || "").trim(),
      })
      setMessage(result.message || "Your message has been sent.")
      event.currentTarget.reset()
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Your message could not be sent. Please try again."
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className="grid gap-4" onSubmit={handleSubmit}>
      <label className="grid gap-1.5 text-sm font-medium text-slate-700">
        Name
        <input
          className="min-h-11 rounded-lg border border-slate-300 px-3"
          name="name"
          maxLength={100}
          required
        />
      </label>
      <label className="grid gap-1.5 text-sm font-medium text-slate-700">
        Email
        <input
          className="min-h-11 rounded-lg border border-slate-300 px-3"
          name="email"
          type="email"
          maxLength={254}
          required
        />
      </label>
      <label className="grid gap-1.5 text-sm font-medium text-slate-700">
        Message
        <textarea
          className="min-h-32 rounded-lg border border-slate-300 px-3 py-2"
          name="message"
          maxLength={3000}
          required
        />
      </label>
      {message && (
        <p className="rounded-lg bg-slate-50 p-3 text-sm text-slate-700" role="status">
          {message}
        </p>
      )}
      <button
        className="min-h-11 rounded-lg bg-violet-700 px-5 font-semibold text-white hover:bg-violet-800 disabled:opacity-60"
        disabled={isSubmitting}
        type="submit"
      >
        {isSubmitting ? "Sending…" : "Send message"}
      </button>
    </form>
  )
}
