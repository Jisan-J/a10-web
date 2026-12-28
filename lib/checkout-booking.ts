export const PENDING_BOOKING_STORAGE_KEY = "geargrid-pending-booking"

export type PendingBookingDetails = {
  startDate: string
  endDate: string
  phone: string
  deliveryAddress: string
  specialInstructions: string
}

export const isPendingBookingDetails = (
  value: unknown,
): value is PendingBookingDetails =>
  typeof value === "object" &&
  value !== null &&
  "startDate" in value &&
  typeof value.startDate === "string" &&
  value.startDate.length > 0 &&
  "endDate" in value &&
  typeof value.endDate === "string" &&
  value.endDate.length > 0 &&
  "phone" in value &&
  typeof value.phone === "string" &&
  value.phone.length > 0 &&
  value.phone.length <= 500 &&
  "deliveryAddress" in value &&
  typeof value.deliveryAddress === "string" &&
  value.deliveryAddress.length > 0 &&
  value.deliveryAddress.length <= 500 &&
  "specialInstructions" in value &&
  typeof value.specialInstructions === "string" &&
  value.specialInstructions.length <= 500
