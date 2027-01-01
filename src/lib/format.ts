// src/lib/format.ts

/** Formatea un número como moneda. Ideal para totales ya calculados. */
export const formatAmount = (amount: number, currencyCode: string): string => {
  if (!Number.isFinite(amount)) return "—";
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: currencyCode,
    maximumFractionDigits: currencyCode === "XAF" ? 0 : 2,
  }).format(amount);
};

/** Formatea un objeto { XAF, EUR, USD } en la moneda elegida. */
export const formatPrice = (
  prices: { XAF: number; EUR: number; USD: number } | undefined,
  currencyCode: string
): string => {
  if (!prices) return "—";
  const amount = prices[currencyCode as keyof typeof prices] ?? prices.XAF;
  return formatAmount(amount, currencyCode);
};