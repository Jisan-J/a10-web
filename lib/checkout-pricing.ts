export const BDT_PER_USD = 120

export const bdtToUsdCents = (amountInBdt: number) =>
  Math.round((amountInBdt / BDT_PER_USD) * 100)
