import Link from "next/link"

import type {
  AppRole,
} from "@/lib/roles"
import type { DashboardRecordsResponse } from "@/lib/api/marketplace"
import { DashboardRecordActions } from "./dashboard-record-actions"

const columns: Record<AppRole, Record<string, string[]>> = {
  buyer: {
    purchases: [
      "orderId",
      "purchaseDate",
      "products",
      "totalAmount",
      "paymentStatus",
      "orderStatus",
    ],
    reviews: ["productName", "rating", "comment", "reviewDate"],
  },
  seller: {
    sales: [
      "orderId",
      "product",
      "purchaseDate",
      "quantity",
      "grossSale",
      "commission",
      "netEarnings",
    ],
    earnings: ["date", "grossSales", "commission", "netEarnings"],
    reviews: ["productName", "buyerName", "rating", "comment", "reviewDate"],
  },
  admin: {
    users: ["name", "email", "role", "accountStatus", "registeredAt"],
    "seller-applications": [
      "storeName",
      "sellerName",
      "status",
      "submittedAt",
    ],
    products: ["name", "category", "sellerName", "price", "status", "createdAt"],
    orders: [
      "orderId",
      "buyerEmail",
      "products",
      "totalAmount",
      "status",
      "createdAt",
    ],
    payments: [
      "transactionId",
      "orderId",
      "buyerEmail",
      "provider",
      "amount",
      "status",
      "validatedAt",
    ],
    reviews: [
      "reviewerName",
      "productName",
      "rating",
      "comment",
      "reviewDate",
    ],
  },
}

function formatColumn(column: string) {
  return column
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (value) => value.toUpperCase())
}

export function DashboardRecords({
  role,
  section,
  records,
  search,
  status,
}: {
  role: AppRole
  section: string
  records: DashboardRecordsResponse
  search: string
  status: string
}) {
  const fields = columns[role][section] || []

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <form
        action={`/dashboard/${role}/${section}`}
        className="grid gap-3 border-b border-slate-200 p-4 sm:grid-cols-[minmax(0,1fr)_180px_auto]"
        method="get"
      >
        <input
          className="min-h-11 rounded-lg border border-slate-300 px-3 text-sm"
          defaultValue={search}
          name="search"
          placeholder={`Search ${section.replaceAll("-", " ")}...`}
        />
        <select
          className="min-h-11 rounded-lg border border-slate-300 bg-white px-3 text-sm"
          defaultValue={status}
          name="status"
        >
          <option value="">All statuses</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
          <option value="paid">Paid</option>
          <option value="failed">Failed</option>
        </select>
        <button
          className="min-h-11 rounded-lg bg-violet-700 px-4 text-sm font-semibold text-white hover:bg-violet-800"
          type="submit"
        >
          Filter
        </button>
      </form>

      <div className="flex items-center justify-between gap-3 px-4 py-3 text-sm text-slate-600">
        <p>{records.totalResults} results</p>
        <p>
          Page {records.currentPage} of {records.totalPages}
        </p>
      </div>

      {records.items.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] text-left text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                {fields.map((field) => (
                  <th className="px-4 py-3 font-medium" key={field}>
                    {formatColumn(field)}
                  </th>
                ))}
                {role === "admin" && (
                  <th className="px-4 py-3 font-medium">Actions</th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {records.items.map((record, index) => (
                <tr key={String(record._id ?? record.orderId ?? index)}>
                  {fields.map((field) => (
                    <td
                      className="max-w-72 px-4 py-3 text-slate-700"
                      key={field}
                    >
                      {record[field] === null
                        ? "—"
                        : String(record[field] ?? "—")}
                    </td>
                  ))}
                  {role === "admin" && (
                    <td className="px-4 py-3">
                      <DashboardRecordActions
                        role={role}
                        section={section}
                        record={record}
                      />
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="px-5 py-12 text-center text-sm text-slate-500">
          No {section.replaceAll("-", " ")} found.
        </p>
      )}

      {records.totalPages > 1 && (
        <div className="flex items-center justify-between border-t border-slate-200 p-4 text-sm">
          {records.currentPage > 1 ? (
            <Link
              className="font-medium text-violet-700"
              href={`/dashboard/${role}/${section}?page=${records.currentPage - 1}&search=${encodeURIComponent(search)}&status=${encodeURIComponent(status)}`}
            >
              Previous
            </Link>
          ) : (
            <span />
          )}
          {records.currentPage < records.totalPages ? (
            <Link
              className="font-medium text-violet-700"
              href={`/dashboard/${role}/${section}?page=${records.currentPage + 1}&search=${encodeURIComponent(search)}&status=${encodeURIComponent(status)}`}
            >
              Next
            </Link>
          ) : (
            <span />
          )}
        </div>
      )}
    </section>
  )
}
