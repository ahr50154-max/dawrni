export function formatCurrency(amount: number | null, locale: string = 'de'): string {
  if (amount === null) return '';
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}
