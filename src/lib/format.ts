// Mexican formats from brand/voice-and-tone.md.

const money = new Intl.NumberFormat("es-MX", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** $18,336.40, or $750.00 USD for foreign currencies. */
export function formatMoney(value: number, currency = "MXN") {
  const amount = `$${money.format(value)}`;
  return currency === "MXN" ? amount : `${amount} ${currency}`;
}

const months = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

/** 2026-11-05 -> 05 nov 2026 */
export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-");
  return `${d} ${months[Number(m) - 1]} ${y}`;
}

/** 1536000 -> 1.5 MB */
export function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
