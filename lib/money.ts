/** Money for the gift flow, the same as the app's: bank transfers in NGN, GBP or USD. */
export const currencies = ["NGN", "GBP", "USD"] as const;
export type Currency = (typeof currencies)[number];

export const symbols: Record<Currency, string> = { NGN: "₦", GBP: "£", USD: "$" };

/** Quick amounts, as in the app. */
export const presets: Record<Currency, number[]> = {
  NGN: [1000, 2000, 5000, 10000],
  GBP: [5, 10, 20, 50],
  USD: [5, 10, 25, 50],
};

export function isCurrency(code: string): code is Currency {
  return (currencies as readonly string[]).includes(code);
}

/** "₦5,000", "£12.50": decimals only when there are some. */
export function formatMoney(amount: number, currency: string) {
  const symbol = isCurrency(currency) ? symbols[currency] : `${currency} `;
  const whole = Number.isInteger(Math.round(amount * 100) / 100);
  return symbol + amount.toLocaleString("en-US", {
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: 2,
  });
}

/** "5,000", "12.5" → 5000, 12.5. */
export function parseAmount(text: string) {
  const value = Number(text.replace(/,/g, ""));
  return text.trim() && Number.isFinite(value) ? value : null;
}

/** As the visitor types: digits grouped with commas, up to 2 decimals. Null to reject the keystroke. */
export function formatTyped(text: string) {
  const raw = text.replace(/,/g, "");
  if (!raw) return "";
  if (!/^\d{0,9}(\.\d{0,2})?$/.test(raw)) return null;
  const [whole, decimals] = raw.split(".");
  return whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",") + (decimals === undefined ? "" : `.${decimals}`);
}

/** How much 1 USD is in each currency. */
export type Rates = Partial<Record<string, number>>;

export function fromUsd(usd: number, currency: string, rates: Rates | null) {
  if (currency === "USD") return usd;
  const rate = rates?.[currency];
  return rate ? usd * rate : null;
}

export function toUsd(amount: number, currency: string, rates: Rates | null) {
  if (currency === "USD") return amount;
  const rate = rates?.[currency];
  return rate ? amount / rate : null;
}
