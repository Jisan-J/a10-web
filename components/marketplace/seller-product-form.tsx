"use client"

import { useState } from "react"
import type { FormEvent } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

import { createSellerProduct, type ProductCategory } from "@/lib/api/marketplace"

const allowedExtensions = new Set(["zip", "pdf", "fig", "pptx"])
const maxFileSize = 100 * 1024 * 1024

function getExtension(fileName: string) {
  return fileName.split(".").pop()?.toLowerCase() || ""
}

function getPreviewImageUrls(value: FormDataEntryValue | null) {
  const urls = String(value || "")
    .split(/\r?\n/)
    .map((url) => url.trim())
    .filter(Boolean)

  for (const url of urls) {
    try {
      const parsedUrl = new URL(url)
      if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
        throw new Error()
      }
    } catch {
      throw new Error("Preview images must use valid HTTP or HTTPS URLs.")
    }
  }

  return urls
}

export function SellerProductForm({
  categories,
}: {
  categories: ProductCategory[]
}) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setErrorMessage("")

    const form = event.currentTarget
    const formData = new FormData(form)
    const digitalFile = formData.get("digitalFile")
    const price = Number(formData.get("price"))
    const discountValue = String(formData.get("discountPrice") || "")
    const discountPrice = discountValue ? Number(discountValue) : null

    if (!(digitalFile instanceof File) || digitalFile.size === 0) {
      setErrorMessage("Choose the digital product file.")
      return
    }

    const extension = getExtension(digitalFile.name)
    if (!allowedExtensions.has(extension)) {
      setErrorMessage("Allowed file types: ZIP, PDF, FIG, and PPTX.")
      return
    }

    if (digitalFile.size > maxFileSize) {
      setErrorMessage("The digital product file must be 100 MB or smaller.")
      return
    }

    if (!Number.isFinite(price) || price <= 0) {
      setErrorMessage("Enter a regular price greater than zero.")
      return
    }

    if (
      discountPrice !== null &&
      (!Number.isFinite(discountPrice) ||
        discountPrice < 0 ||
        discountPrice >= price)
    ) {
      setErrorMessage("Discount price must be lower than the regular price.")
      return
    }

    let previewImageUrls: string[]
    try {
      previewImageUrls = getPreviewImageUrls(formData.get("previewImages"))
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Check the preview image URLs."
      )
      return
    }

    formData.set("fileType", extension.toUpperCase())
    formData.set("fileSize", String(digitalFile.size / (1024 * 1024)))
    formData.set("previewImages", JSON.stringify(previewImageUrls))
    formData.set(
      "tags",
      JSON.stringify(
        String(formData.get("tags") || "")
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean)
      )
    )
    formData.set("discountPrice", discountPrice === null ? "" : String(discountPrice))

    setIsSubmitting(true)

    try {
      await createSellerProduct(formData)
      toast.success("Product submitted for review.")
      form.reset()
      router.push("/dashboard/seller/products")
      router.refresh()
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Could not create the product."
      setErrorMessage(message)
      toast.error(message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form
      className="grid gap-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
      onSubmit={handleSubmit}
    >
      <label className="grid gap-1.5 text-sm font-medium text-slate-700">
        Product name
        <input
          className="min-h-11 rounded-lg border border-slate-300 px-3"
          name="name"
          maxLength={160}
          required
        />
      </label>

      <label className="grid gap-1.5 text-sm font-medium text-slate-700">
        Category
        <select
          className="min-h-11 rounded-lg border border-slate-300 bg-white px-3"
          name="category"
          required
          defaultValue=""
        >
          <option value="" disabled>
            Choose a category
          </option>
          {categories
            .filter((category) => category.active)
            .map((category) => (
              <option key={category._id ?? category.slug} value={category.name}>
                {category.name}
              </option>
            ))}
        </select>
      </label>

      <label className="grid gap-1.5 text-sm font-medium text-slate-700">
        Short description
        <input
          className="min-h-11 rounded-lg border border-slate-300 px-3"
          name="shortDescription"
          maxLength={240}
          required
        />
      </label>

      <label className="grid gap-1.5 text-sm font-medium text-slate-700">
        Full description
        <textarea
          className="min-h-32 rounded-lg border border-slate-300 px-3 py-2"
          name="description"
          maxLength={5000}
          required
        />
      </label>

      <label className="grid gap-1.5 text-sm font-medium text-slate-700">
        Thumbnail image URL
        <input
          className="min-h-11 rounded-lg border border-slate-300 px-3"
          name="thumbnail"
          type="url"
          required
        />
      </label>

      <label className="grid gap-1.5 text-sm font-medium text-slate-700">
        Preview image URLs (one per line)
        <textarea
          className="min-h-24 rounded-lg border border-slate-300 px-3 py-2"
          name="previewImages"
          placeholder="https://..."
        />
      </label>

      <label className="grid gap-1.5 text-sm font-medium text-slate-700">
        Digital product file (ZIP, PDF, FIG, or PPTX; max 100 MB)
        <input
          className="rounded-lg border border-slate-300 p-2"
          name="digitalFile"
          type="file"
          accept=".zip,.pdf,.fig,.pptx"
          required
        />
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-medium text-slate-700">
          Regular price (USD)
          <input
            className="min-h-11 rounded-lg border border-slate-300 px-3"
            name="price"
            type="number"
            min="0.01"
            step="0.01"
            required
          />
        </label>
        <label className="grid gap-1.5 text-sm font-medium text-slate-700">
          Discount price (optional)
          <input
            className="min-h-11 rounded-lg border border-slate-300 px-3"
            name="discountPrice"
            type="number"
            min="0"
            step="0.01"
          />
        </label>
      </div>

      <label className="grid gap-1.5 text-sm font-medium text-slate-700">
        Tags (comma separated)
        <input
          className="min-h-11 rounded-lg border border-slate-300 px-3"
          name="tags"
          placeholder="design, template, figma"
        />
      </label>

      <p className="text-sm text-slate-500">
        New listings are submitted as pending and cannot be published by the
        seller before review.
      </p>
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
        {isSubmitting ? "Submitting…" : "Submit for review"}
      </button>
    </form>
  )
}
