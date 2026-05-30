/** Format an integer number of pence/cents as GBP. */
export function formatMoney(cents: number): string {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
  }).format(cents / 100);
}

/** Parse a user-entered pound string (e.g. "12.50") into integer pence. */
export function poundsToCents(value: string | number): number {
  const n = typeof value === "number" ? value : parseFloat(value);
  if (!Number.isFinite(n)) return 0;
  return Math.round(n * 100);
}

/** Convert integer pence into a plain pounds number for form inputs. */
export function centsToPounds(cents: number): number {
  return Math.round(cents) / 100;
}
