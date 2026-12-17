/** Reads a listing price such as "₹4.2 Cr" or "₹85 Lakh" as a number of rupees. */
export function priceInRupees(price: string): number | undefined {
  const match = /([\d.]+)\s*(cr|lakh|l)\b/i.exec(price.replaceAll(",", ""));
  const amount = Number(match?.[1]);
  const unit = match?.[2]?.toLowerCase();
  if (!unit || !Number.isFinite(amount) || amount <= 0) return undefined;
  return Math.round(amount * (unit === "cr" ? 10_000_000 : 100_000));
}

/** Monthly instalment (EMI) for a loan repaid in equal monthly payments. */
export function monthlyPayment(loan: number, yearlyRatePercent: number, years: number): number {
  const months = Math.round(years * 12);
  if (loan <= 0 || months <= 0) return 0;
  const rate = yearlyRatePercent / 12 / 100;
  if (rate <= 0) return loan / months;
  const growth = (1 + rate) ** months;
  return (loan * rate * growth) / (growth - 1);
}

const rupees = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function formatRupees(value: number): string {
  return rupees.format(Math.round(value));
}

/** Large amounts the way listings show them: "₹3.36 Cr", "₹84 Lakh". */
export function formatCrore(value: number): string {
  if (value >= 10_000_000) return `₹${Number((value / 10_000_000).toFixed(2))} Cr`;
  if (value >= 100_000) return `₹${Number((value / 100_000).toFixed(1))} Lakh`;
  return formatRupees(value);
}
