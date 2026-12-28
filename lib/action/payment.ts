/*  
const BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
 
export const checkoutVerify = async (sessionId: string) => {
  const res = await fetch(`${BASE_URL}/payments/checkout-verify`, {
    method: 'post',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ sessionId }),
    cache: 'no-store',
  });

  const body = await res.text();
  const contentType = res.headers.get('content-type') ?? '';
  let data: unknown = body;

  if (contentType.includes('application/json') && body) {
    data = JSON.parse(body);
  }

  return {
    ok: res.ok,
    status: res.status,
    data,
  };
}; */


const BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export const checkoutVerify = async (
  sessionId: string,
  booking: {
    startDate: string;
    endDate: string;
    phone: string;
    deliveryAddress: string;
    specialInstructions: string;
  }
) => {
  const res = await fetch(`${BASE_URL}/payments/checkout-verify`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      sessionId,
      booking,
    }),
    cache: "no-store",
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Payment verification failed");
  }

  return data;
};
