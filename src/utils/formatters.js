const currencyFormatter = new Intl.NumberFormat("tr-TR", {
  currency: "TRY",
  maximumFractionDigits: 0,
  style: "currency"
});

export function formatCurrency(value) {
  return currencyFormatter.format(value);
}
