import { NextResponse } from "next/server"

import { getSession } from "@/lib/core/server"

const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000"

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession()
  if (!session?.user?.email) {
    return NextResponse.json(
      { message: "Please sign in before leaving a review." },
      { status: 401 }
    )
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json(
      { message: "A valid rating and comment are required." },
      { status: 400 }
    )
  }
  if (
    typeof body !== "object" ||
    body === null ||
    !("rating" in body) ||
    typeof body.rating !== "number" ||
    !("comment" in body) ||
    typeof body.comment !== "string"
  ) {
    return NextResponse.json(
      { message: "A valid rating and comment are required." },
      { status: 400 }
    )
  }

  const { id } = await params
  const response = await fetch(
    `${BASE_URL}/equipments/${encodeURIComponent(id)}/reviews`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: session.user.email,
        name: session.user.name || session.user.email.split("@")[0],
        image: session.user.image || "",
        rating: body.rating,
        comment: body.comment,
      }),
      cache: "no-store",
    }
  )

  const result: unknown = await response.json()
  return NextResponse.json(result, { status: response.status })
}
