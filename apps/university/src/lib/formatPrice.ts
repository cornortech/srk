// One way to write a plan price everywhere (cards, plan page, checkout),
// always from the price stored in the database, e.g. "NPR 2,284.29".
export function formatPrice(currency: string | undefined, amount: number | string | undefined) {
  const n = Number(amount);
  const value = Number.isFinite(n)
    ? n.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 })
    : String(amount ?? "");
  return `${currency ?? "NPR"} ${value}`;
}

// Prices in the database already include tax; say so wherever one is shown.
export const TAX_NOTE = "incl. tax";

// Plans are paid once, not monthly.
export const ONE_TIME = "one-time payment";

// The database wording for support says 24/7, but support runs 7 AM to 11 PM.
// Fix the wording on screen without touching stored data.
export function planFeatureText(text: string) {
  return /24\s*\/\s*7/.test(text) ? "Dedicated support every day, 7 AM to 11 PM" : text;
}
