
import { NextResponse } from "next/server";

import { getSession } from "@/lib/core/server";
import { isPendingBookingDetails } from "@/lib/checkout-booking";
import { checkoutVerify } from "@/lib/action/payment";

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();

    if (
      typeof body !== "object" ||
      body === null ||
      !("sessionId" in body) ||
      typeof body.sessionId !== "string" ||
      !("booking" in body) ||
      !isPendingBookingDetails(body.booking)
    ) {
      return NextResponse.json(
        { error: "Valid payment and booking details are required." },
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
    const result = await checkoutVerify(
      body.sessionId,
      body.booking
    );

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
