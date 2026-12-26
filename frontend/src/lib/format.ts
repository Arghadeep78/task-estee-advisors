const price = new Intl.NumberFormat("en-IN", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
const date = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});
const time = new Intl.DateTimeFormat("en-US", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: true,
});

export const formatPrice = (n: number) => `₹ ${price.format(n)}`;

export const formatChange = (n: number) =>
  `${n > 0 ? "+" : n < 0 ? "-" : ""}₹ ${price.format(Math.abs(n))}`;

export const formatPct = (n: number) => `${n > 0 ? "+" : ""}${n.toFixed(2)}%`;

export function formatVolume(n: number): string {
  if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(1)}K`;
  return String(n);
}

export const formatDate = (d: Date) => date.format(d);
export const formatTime = (d: Date) => time.format(d);
