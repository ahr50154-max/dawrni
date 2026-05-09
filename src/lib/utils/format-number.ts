export function formatNumber(n: number, locale: string = 'de'): string {
  return new Intl.NumberFormat(locale).format(n);
}
