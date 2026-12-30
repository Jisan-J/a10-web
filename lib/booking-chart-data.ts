import type { BookingDataType } from "@/lib/eqtype"

export type BookingChartData = {
  monthlySales: { month: string; sales: number }[]
  monthlyEarnings: { month: string; earnings: number }[]
  bestSellingProducts: { name: string; sales: number }[]
}

export function getBookingChartData(
  bookings: BookingDataType[]
): BookingChartData {
  const monthly = new Map<
    string,
    { month: string; sales: number; earnings: number }
  >()
  const equipmentSales = new Map<string, number>()
  const monthFormatter = new Intl.DateTimeFormat("en-US", {
    month: "short",
    year: "numeric",
  })

  for (const booking of bookings) {
    const paymentStatus = booking.payment?.status?.toLowerCase()
    if (
      paymentStatus !== "paid" &&
      paymentStatus !== "complete" &&
      paymentStatus !== "completed" &&
      paymentStatus !== "succeeded"
    ) {
      continue
    }

    const date = new Date(
      booking.createdAt || booking.purchaseDate || booking.startDate || ""
    )
    if (Number.isNaN(date.getTime())) {
      continue
    }

    const monthKey = `${date.getFullYear()}-${String(
      date.getMonth() + 1
    ).padStart(2, "0")}`
    const monthData = monthly.get(monthKey) ?? {
      month: monthFormatter.format(date),
      sales: 0,
      earnings: 0,
    }
    monthData.sales += 1
    monthData.earnings += booking.totalPrice
    monthly.set(monthKey, monthData)

    const equipmentName = booking.equipmentName || "Equipment"
    equipmentSales.set(
      equipmentName,
      (equipmentSales.get(equipmentName) ?? 0) + booking.quantity
    )
  }

  const monthlyData = [...monthly.entries()]
    .sort(([firstMonth], [secondMonth]) => firstMonth.localeCompare(secondMonth))
    .map(([, data]) => data)

  return {
    monthlySales: monthlyData.map(({ month, sales }) => ({ month, sales })),
    monthlyEarnings: monthlyData.map(({ month, earnings }) => ({
      month,
      earnings,
    })),
    bestSellingProducts: [...equipmentSales.entries()]
      .map(([name, sales]) => ({ name, sales }))
      .sort((first, second) => second.sales - first.sales),
  }
}
