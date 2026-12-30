"use client"

import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { useSession } from "@/lib/auth-client"
import type { MarketplaceProduct } from "@/lib/api/marketplace"
import { CART_STORAGE_KEY, parseCart, saveCart } from "@/lib/cart"
import { EquipmentDataType } from "@/lib/eqtype"

export function PurchaseActions({
  product,
}: {
  product: EquipmentDataType
}) {
  const router = useRouter()
  const { data: session } = useSession()

  const addToCart = () => {
    const productId = product._id ?? product.slug
    let cart = []

    try {
      cart = parseCart(localStorage.getItem(CART_STORAGE_KEY) || "[]")
    } catch (error) {
      console.error("Could not read the saved PixelMart cart", error)
      toast.error("Your saved cart could not be read. Clear it and try again.")
      return
    }

    const existing = cart.find((item) => item.productId === productId)

    if (existing) {
      toast.info("This product is already in your cart.")
      return
    }

    try {
      saveCart([
        ...cart,
        {
          productId,
          slug: product.slug,
          name: product.name,
          thumbnail: product.thumbnail ?? "",
          unitPrice: product.discountPrice ?? product.price,
          quantity: 1,
        },
      ])
    } catch (error) {
      console.error("Could not update the saved PixelMart cart", error)
      toast.error("Your cart could not be updated. Check browser storage.")
      return
    }
    toast.success("Added to cart.")
    router.refresh()
  }

  const buyNow = () => {
    if (!session?.user) {
      router.push(
        `/login?callbackURL=${encodeURIComponent(`/products/${product.slug}`)}`
      )
      return
    }

    addToCart()
    router.push("/cart")
  }

  return (
    <div className="grid gap-3">
      <button
        className="min-h-12 rounded-xl bg-violet-700 px-5 font-semibold text-white hover:bg-violet-800"
        onClick={buyNow}
        type="button"
      >
        Buy now
      </button>
      <button
        className="min-h-12 rounded-xl border border-violet-200 bg-white px-5 font-semibold text-violet-800 hover:bg-violet-50"
        onClick={addToCart}
        type="button"
      >
        Add to cart
      </button>
    </div>
  )
}
