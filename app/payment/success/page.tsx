import { redirect } from "next/navigation"

export default async function PaymentSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string | string[] }>
}) {
  const params = await searchParams
  const sessionId = Array.isArray(params.session_id)
    ? params.session_id[0]
    : params.session_id

  if (!sessionId) {
    redirect("/equipment")
  }

  redirect(`/checkout/success?session_id=${encodeURIComponent(sessionId)}`)
}
