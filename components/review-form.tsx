"use client"

import { useState } from "react"
import type { FormEvent } from "react"
import { MessageSquareHeart, Star } from "lucide-react"
import { toast } from "sonner"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"

const MAX_RATING = 5

export function ReviewForm({ equipmentId }: { equipmentId: string }) {
  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)
  const [comment, setComment] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const activeRating = hoveredRating || rating
  const submitReview = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!rating) {
      toast.error("Please select a rating.")
      return
    }

    if (!comment.trim()) {
      toast.error("Please write a comment.")
      return
    }
    if (comment.trim().length > 2000) {
      toast.error("Your review must be 2000 characters or less.")
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch(`/api/equipments/${equipmentId}/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rating, comment }),
      })
      const result: unknown = await response.json()

      if (!response.ok) {
        const message =
          typeof result === "object" &&
          result !== null &&
          "message" in result &&
          typeof result.message === "string"
            ? result.message
            : "Could not submit your review."
        throw new Error(message)
      }

      setRating(0)
      setComment("")
      toast.success("Your review was added.")
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Could not submit your review."
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card className="equipment-review-card overflow-hidden rounded-2xl">
      <CardContent className="space-y-5 p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <span className="icon-tile grid size-10 shrink-0 place-items-center rounded-xl border">
            <MessageSquareHeart size={18} aria-hidden="true" />
          </span>

          <div className="min-w-0">
            <p className="eyebrow text-xs font-semibold tracking-wider uppercase">
              Share your experience
            </p>
            <h2 className="mt-1 text-lg font-bold">Give Review</h2>
            <p className="muted mt-1 text-sm leading-5">
              Rate this product and let other buyers know what to expect.
            </p>
          </div>
        </div>

        <form className="space-y-4" onSubmit={submitReview}>
          {/* Star Rating */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-semibold">Your rating</span>

              <span aria-live="polite" className="muted text-xs font-semibold">
                {activeRating > 0
                  ? `${activeRating} / ${MAX_RATING}`
                  : "No rating yet"}
              </span>
            </div>

            <div
              role="radiogroup"
              aria-label="Product rating"
              className="equipment-detail-tile flex items-center gap-1 rounded-xl p-2"
              onMouseLeave={() => setHoveredRating(0)}
            >
              {Array.from({ length: MAX_RATING }, (_, index) => index + 1).map(
                (value) => (
                  <button
                    key={value}
                    type="button"
                    role="radio"
                    aria-checked={value === rating}
                    aria-label={`${value} star${value > 1 ? "s" : ""}`}
                    className={cn(
                      "rounded-lg p-1.5 transition",
                      value <= activeRating
                        ? "stars"
                        : "text-slate-300 hover:text-slate-400"
                    )}
                    onClick={() => setRating(value)}
                    onMouseEnter={() => setHoveredRating(value)}
                  >
                    <Star
                      size={24}
                      className="fill-current"
                      aria-hidden="true"
                    />
                  </button>
                )
              )}
            </div>
          </div>

          {/* Comment */}
          <div className="space-y-2">
            <label htmlFor="review-comment" className="text-sm font-semibold">
              Your review
            </label>

            <Textarea
              id="review-comment"
              name="comment"
              rows={4}
              placeholder="Write your review here..."
              className="min-h-32 resize-none"
              maxLength={2000}
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              required
            />
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="equipment-request-button h-12 w-full rounded-xl font-bold text-white"
          >
            <MessageSquareHeart size={17} className="mr-2" />
            {isSubmitting ? "Submitting..." : "Give Review"}
          </Button>

          <p className="muted text-center text-xs">
            Your review is published once it is verified.
          </p>
        </form>
      </CardContent>
    </Card>
  )
}
