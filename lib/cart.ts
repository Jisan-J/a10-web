export type CartItem = {
  productId: string
  slug: string
  name: string
  thumbnail: string
  unitPrice: number
  quantity: number
}

export const CART_STORAGE_KEY = "pixelmart-cart"
const CART_CHANGE_EVENT = "pixelmart-cart-change"

export function subscribeToCart(onChange: () => void) {
  if (typeof window === "undefined") {
    return () => {}
  }

  window.addEventListener("storage", onChange)
  window.addEventListener(CART_CHANGE_EVENT, onChange)

  return () => {
    window.removeEventListener("storage", onChange)
    window.removeEventListener(CART_CHANGE_EVENT, onChange)
  }
}

export function getCartSnapshot() {
  try {
    return localStorage.getItem(CART_STORAGE_KEY) || "[]"
  } catch {
    return ""
  }
}

export function getServerCartSnapshot() {
  return "[]"
}

export function saveCart(items: CartItem[]) {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
  window.dispatchEvent(new Event(CART_CHANGE_EVENT))
}

export function parseCart(value: string): CartItem[] {
  const parsed: unknown = JSON.parse(value)

  if (
    !Array.isArray(parsed) ||
    parsed.some(
      (item) =>
        !item ||
        typeof item.productId !== "string" ||
        typeof item.slug !== "string" ||
        typeof item.name !== "string" ||
        typeof item.thumbnail !== "string" ||
        typeof item.unitPrice !== "number" ||
        item.quantity !== 1
    )
  ) {
    throw new Error("The saved cart data is invalid.")
  }

  return parsed as CartItem[]
}
