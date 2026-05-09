export function formatCurrency(value: number): string {
  return `$${value.toFixed(2)}`;
}

export function formatPurchaseYear(value: number): string {
  return String(value);
}

export function normalizeText(value: string): string {
  return value.trim().toLowerCase();
}