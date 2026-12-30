import Image from "next/image"
import Link from "next/link"
import { CheckCircle2, Star } from "lucide-react"

import type {
  MarketplaceProduct,
  ProductReview,
} from "@/lib/api/marketplace"
import { PurchaseActions } from "./purchase-actions"
import { EquipmentDataType } from "@/lib/eqtype"

export function ProductDetail({
  product,

}: {
  product: EquipmentDataType
}) {
  const price = product.discountPrice ?? product.price

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 lg:px-8">
      <nav className="mb-6 text-sm text-slate-500" aria-label="Breadcrumb">
        <Link className="hover:text-violet-700" href="/products">
          Products
        </Link>
        <span className="px-2">/</span>
        <span className="text-slate-800">{product.category}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(320px,0.8fr)]">
        <div className="space-y-5">
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-slate-100">
            {product.thumbnail && (
              <Image
                src={product.thumbnail}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 65vw"
                className="object-cover"
              />
            )}
          </div>
          {product.previewImages.length > 0 && (
            <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
              {product.previewImages.map((image, index) => (
                <div
                  className="relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-100"
                  key={`${image}-${index}`}
                >
                  <Image
                    src={image}
                    alt={`${product.name} preview ${index + 1}`}
                    fill
                    sizes="(max-width: 640px) 33vw, 20vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          )}

          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-xl font-semibold text-slate-900">
              About this product
            </h2>
            <p className="mt-3 whitespace-pre-line leading-7 text-slate-600">
              {product.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {product.tags.map((tag) => (
                <span
                  className="rounded-full bg-violet-50 px-3 py-1 text-sm text-violet-800"
                  key={tag}
                >
                  {tag}
                </span>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold text-slate-900">
                  Customer reviews
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {product.totalReviews} verified reviews
                </p>
              </div>
              <div className="flex items-center gap-1 font-semibold text-amber-600">
                <Star size={16} fill="currentColor" aria-hidden="true" />
                {product.rating.toFixed(1)}
              </div>
            </div>
           {/*  {reviews?.length > 0 ? (
              <div className="mt-5 divide-y divide-slate-100">
                {reviews.map((review) => (
                  <article className="py-4 first:pt-0" key={review._id}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-medium text-slate-900">
                        {review.buyerName}
                      </p>
                      <span className="flex items-center gap-1 text-sm text-amber-600">
                        <Star
                          size={14}
                          fill="currentColor"
                          aria-hidden="true"
                        />
                        {review.rating}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {review.comment}
                    </p>
                    {review.verifiedPurchase && (
                      <p className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                        <CheckCircle2 size={14} aria-hidden="true" />
                        Verified purchase
                      </p>
                    )}
                  </article>
                ))}
              </div>
            ) : (
              <p className="mt-5 text-sm text-slate-500">
                No verified reviews yet.
              </p>
            )} */}
          </section>
        </div>

        <aside className="space-y-5">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:sticky lg:top-24">
            <p className="text-sm font-medium text-violet-700">
              {product.category}
            </p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">
              {product.name}
            </h1>
            <p className="mt-3 leading-6 text-slate-600">
              {product.shortDescription}
            </p>
            <div className="mt-5 flex items-center justify-between border-y border-slate-100 py-4">
              <span className="text-sm text-slate-500">Price</span>
              <span className="flex items-baseline gap-2">
                <strong className="text-2xl text-slate-950">
                  ${price.toFixed(2)}
                </strong>
                {product.discountPrice !== null && (
                  <span className="text-sm text-slate-400 line-through">
                    ${product.price.toFixed(2)}
                  </span>
                )}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 py-4 text-sm">
              <div>
                <p className="text-slate-500">File type</p>
                <p className="mt-1 font-medium text-slate-900">
                  {product.file.fileType}
                </p>
              </div>
              <div>
                <p className="text-slate-500">File size</p>
                <p className="mt-1 font-medium text-slate-900">
                  {product.file.fileSize.toFixed(2)} MB
                </p>
              </div>
              <div>
                <p className="text-slate-500">Last updated</p>
                <p className="mt-1 font-medium text-slate-900">
                  {new Date(product.updatedAt).toLocaleDateString()}
                </p>
              </div>
              <div>
                <p className="text-slate-500">Rating</p>
                <p className="mt-1 font-medium text-slate-900">
                  {product.rating.toFixed(1)} / 5
                </p>
              </div>
            </div>
            <PurchaseActions product={product} />
            <p className="mt-3 text-center text-xs text-slate-500">
              Secure one-time purchase. Download after payment confirmation.
            </p>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-500">Created by</p>
            <div className="mt-3 flex items-center gap-3">
              <div className="relative size-11 overflow-hidden rounded-full bg-slate-100">
                <Image
                  src={product.seller.image}
                  alt={product.seller.name}
                  fill
                  sizes="44px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-semibold text-slate-900">
                  {product.seller.storeName || product.seller.name}
                </p>
                <p className="text-sm text-slate-500">{product.seller.name}</p>
              </div>
            </div>
          </section>
        </aside>
      </div>
    </main>
  )
}
