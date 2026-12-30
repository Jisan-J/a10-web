export type MarketplaceProduct = {
  _id?: string
  slug: string
  name: string
  category: string
  shortDescription: string
  description: string
  thumbnail: string
  previewImages: string[]
  file: {
    storageKey: string
    fileType: string
    fileSize: number
    extension: string
  }
  price: number
  discountPrice: number | null
  tags: string[]
  fileType: string
  fileSize: number
  rating: number
  totalReviews: number
  totalSales: number
  status: "approved" | "pending" | "rejected" | "archived"
  seller: {
    name: string
    email: string
    image: string
    storeName: string
  }
  createdAt: string
  updatedAt: string
  rejectionReason?: string
}

export type ProductListResponse = {
  products: MarketplaceProduct[]
  totalResults: number
  currentPage: number
  totalPages: number
  pageSize: number
}

export type ProductFilters = {
  search?: string
  category?: string
  minPrice?: string
  maxPrice?: string
  rating?: string
  fileType?: string
  sort?: string
  page?: string
  pageSize?: string
}

export type ProductCategory = {
  _id?: string
  name: string
  slug: string
  active: boolean
}

export type ProductReview = {
  _id: string
  buyerName: string
  rating: number
  comment: string
  verifiedPurchase: boolean
  createdAt: string
}

export type FeaturedCreator = {
  name: string
  storeName: string
  image: string
  slug: string
  publishedProducts: number
}

export type AdminOverviewData = {
  totalUsers: number
  totalSellers: number
  totalBuyers: number
  totalProducts: number
  pendingApprovals: number
  totalOrders: number
  grossRevenue: number
  monthlySales: { month: string; sales: number; revenue: number }[]
  userRegistrations: { month: string; users: number }[]
  categoryDistribution: { category: string; products: number }[]
}

export type SellerOverviewData = {
  totalProducts: number
  approvedProducts: number
  pendingProducts: number
  rejectedProducts: number
  totalSales: number
  estimatedEarnings: number
  averageRating: number
  monthlySales: { month: string; sales: number }[]
  monthlyEarnings: { month: string; earnings: number }[]
  bestSellingProducts: { name: string; sales: number }[]
}

export type BuyerOverviewData = {
  totalPurchases: number
  totalAmountSpent: number
  downloadableProducts: number
  totalReviews: number
  recentPurchases: {
    orderId: string
    purchasedAt: string
    productName: string
    amount: number
  }[]
  recentDownloads: {
    productName: string
    accessedAt: string
  }[]
}

export type DashboardRecord = Record<string, string | number | boolean | null>

export type DashboardRecordsResponse = {
  items: DashboardRecord[]
  totalResults: number
  currentPage: number
  totalPages: number
  pageSize: number
}

export type CheckoutItem = { productId: string; quantity: number }

export type CheckoutSessionResponse = { url: string }

export type SellerApplication = {
  _id: string
  storeName: string
  storeDescription: string
  contactInformation: string
  status: "pending" | "approved" | "rejected"
  rejectionReason?: string
}

export type CheckoutStatus = {
  status: "paid" | "pending" | "failed"
  orderId?: string
  message?: string
}

export class MarketplaceApiError extends Error {
  constructor(
    message: string,
    public readonly status: number
  ) {
    super(message)
    this.name = "MarketplaceApiError"
  }
}

function getApiBaseUrl() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL||'http://localhost:5000'

  if (apiUrl) {
    return apiUrl.replace(/\/$/, "")
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error("NEXT_PUBLIC_API_URL must be configured in production.")
  }

  return "http://localhost:5000"
}

async function requestJson<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${getApiBaseUrl()}${path}`, {
    cache: "no-store",
    ...init,
  })

  if (!response.ok) {
    const body = (await response.json()) as {
      message?: string
      error?: string
    }

    throw new MarketplaceApiError(
      body.message || body.error || "Marketplace request failed.",
      response.status
    )
  }

  return response.json() as Promise<T>
}

export async function getProducts(
  filters: ProductFilters = {}
): Promise<ProductListResponse> {
  const query = new URLSearchParams()

  for (const [key, value] of Object.entries(filters)) {
    if (value) {
      query.set(key, value)
    }
  }

  const search = query.toString()
  return requestJson<ProductListResponse>(
    `/products${search ? `?${search}` : ""}`
  )
}

export async function getProduct(slug: string): Promise<MarketplaceProduct> {
  return requestJson<MarketplaceProduct>(
    `/products/${encodeURIComponent(slug)}`
  )
}

export async function getProductReviews(
  slug: string
): Promise<ProductReview[]> {
  return requestJson<ProductReview[]>(
    `/products/${encodeURIComponent(slug)}/reviews`
  )
}

export async function getProductCategories(): Promise<ProductCategory[]> {
  return requestJson<ProductCategory[]>("/categories?active=true")
}

export async function getSellerProducts(
  page = "1",
  pageSize = "12"
): Promise<ProductListResponse> {
  const query = new URLSearchParams({ page, pageSize })
  return requestJson<ProductListResponse>(`/seller/products?${query}`)
}

export async function createSellerProduct(
  formData: FormData
): Promise<MarketplaceProduct> {
  return requestJson<MarketplaceProduct>("/seller/products", {
    method: "POST",
    body: formData,
  })
}

export async function archiveSellerProduct(productId: string): Promise<void> {
  const response = await fetch(
    `${getApiBaseUrl()}/seller/products/${encodeURIComponent(productId)}/archive`,
    { method: "PATCH", cache: "no-store" }
  )

  if (!response.ok) {
    const body = (await response.json()) as {
      message?: string
      error?: string
    }

    throw new MarketplaceApiError(
      body.message || body.error || "Could not archive this product.",
      response.status
    )
  }
}

export async function getFeaturedCreators(
  limit = 4
): Promise<FeaturedCreator[]> {
  return requestJson<FeaturedCreator[]>(`/creators/featured?limit=${limit}`)
}

export async function getFeaturedReviews(
  limit = 4
): Promise<ProductReview[]> {
  return requestJson<ProductReview[]>(`/reviews/featured?limit=${limit}`)
}

export async function getAdminOverview(): Promise<AdminOverviewData> {
  return requestJson<AdminOverviewData>("/dashboard/admin/overview")
}

export async function getSellerOverview(): Promise<SellerOverviewData> {
  return requestJson<SellerOverviewData>("/dashboard/seller/overview")
}

export async function getBuyerOverview(): Promise<BuyerOverviewData> {
  return requestJson<BuyerOverviewData>("/dashboard/buyer/overview")
}

export async function getDashboardRecords(
  role: "buyer" | "seller" | "admin",
  section: string,
  page = "1",
  search = "",
  status = ""
): Promise<DashboardRecordsResponse> {
  const query = new URLSearchParams({ page, pageSize: "10" })
  if (search) query.set("search", search)
  if (status) query.set("status", status)

  return requestJson<DashboardRecordsResponse>(
    `/dashboard/${role}/${encodeURIComponent(section)}?${query}`
  )
}

export async function updateAdminUser(
  userId: string,
  input: { role?: "admin" | "seller" | "buyer"; blocked?: boolean }
) {
  return requestJson<{ message: string }>(
    `/admin/users/${encodeURIComponent(userId)}`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    }
  )
}

export async function reviewSellerApplication(
  applicationId: string,
  input: { decision: "approve" | "reject"; reason?: string }
) {
  return requestJson<{ message: string }>(
    `/admin/seller-applications/${encodeURIComponent(applicationId)}`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    }
  )
}

export async function reviewMarketplaceProduct(
  productId: string,
  input: { decision: "approve" | "reject"; reason?: string }
) {
  return requestJson<{ message: string }>(
    `/admin/products/${encodeURIComponent(productId)}`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    }
  )
}

export async function removeMarketplaceReview(
  reviewId: string,
  reason: string
) {
  return requestJson<{ message: string }>(
    `/admin/reviews/${encodeURIComponent(reviewId)}`,
    {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reason }),
    }
  )
}

export async function createCheckoutSession(
  items: CheckoutItem[]
): Promise<CheckoutSessionResponse> {
  return requestJson<CheckoutSessionResponse>("/checkout_sessions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ items }),
  })
}

export async function getMySellerApplication(): Promise<SellerApplication | null> {
  try {
    return await requestJson<SellerApplication>("/seller-applications/me")
  } catch (error) {
    if (error instanceof MarketplaceApiError && error.status === 404) {
      return null
    }

    throw error
  }
}

export async function submitSellerApplication(input: {
  storeName: string
  storeDescription: string
  contactInformation: string
}): Promise<SellerApplication> {
  return requestJson<SellerApplication>("/seller-applications", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  })
}

export async function submitContactMessage(input: {
  name: string
  email: string
  message: string
}) {
  return requestJson<{ message: string }>("/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  })
}

export async function getCheckoutStatus(
  sessionId: string
): Promise<CheckoutStatus> {
  return requestJson<CheckoutStatus>(
    `/checkout_sessions/${encodeURIComponent(sessionId)}`
  )
}
