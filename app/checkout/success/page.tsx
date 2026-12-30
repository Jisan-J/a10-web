import { CheckoutSuccessMessage } from '@/components/checkout-success-message'
import { stripe } from '@/lib/stripe'
import { redirect } from 'next/navigation'


export default async function CheckoutSuccessPage({
  searchParams
}: {
  searchParams: Promise<{ session_id?: string }>
}) {
  const { session_id } = await searchParams

  if (!session_id)
    throw new Error('Please provide a valid session_id (`cs_test_...`)')

  const checkoutSession = await stripe.checkout.sessions.retrieve(session_id)
  const { status, payment_status, customer_details, metadata } = checkoutSession

  if (status === 'open') {
    return redirect('/')
  }

  if (status === 'complete' && payment_status==='paid') {
    return (
    <CheckoutSuccessMessage
      sessionId={session_id}
      requiresPurchase={Boolean(metadata?.equipmentId)}
      customerEmail={customer_details?.email}
    />
    )
  }

  return redirect('/checkout')
}
