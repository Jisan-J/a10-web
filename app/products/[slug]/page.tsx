import { notFound } from "next/navigation"

import { ProductDetail } from "@/components/marketplace/product-detail"
import {
  getProduct,
  getProductReviews,
  MarketplaceApiError,
} from "@/lib/api/marketplace"

export default async function ProductDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  const [product, reviews] = await Promise.all([
    getProduct(slug),
    getProductReviews(slug),
  ]).catch((error: unknown) => {
    if (error instanceof MarketplaceApiError && error.status === 404) {
      notFound()
    }

    throw error
  })

  if (product.status !== "approved") {
    notFound()
  }

  return <ProductDetail product={product} reviews={reviews} />
}
