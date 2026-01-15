export const fmtNumber = (n: number, locale = 'en-US') => new Intl.NumberFormat(locale).format(n);
export const fmtCurrency = (n: number, currency = 'USD', locale = 'en-US') =>
  new Intl.NumberFormat(locale, { style: 'currency', currency }).format(n);
