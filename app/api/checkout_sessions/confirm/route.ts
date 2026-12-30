
import { NextResponse } from "next/server";

import { getSession } from "@/lib/core/server";
import { checkoutVerify } from "@/lib/action/payment";

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();

    if (
      typeof body !== "object" ||
      body === null ||
      !("sessionId" in body) ||
      typeof body.sessionId !== "string" ||
      !body.sessionId
    ) {
      return NextResponse.json(
        { error: "A valid payment session is required." },
        { status: 400 }
      );
    }

    // Check logged-in user
    const userSession = await getSession();

    if (!userSession?.user?.email) {
      return NextResponse.json(
        { error: "Please login to confirm your booking." },
        { status: 401 }
      );
    }

    // Backend verifies Stripe payment
    const result = await checkoutVerify(body.sessionId);

    return NextResponse.json(result);

  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Could not confirm booking.";

    return NextResponse.json(
      { error: message },
      { status: 500 }
    );
  }
}
