export type CurrencyCode = 'EUR' | 'USD' | 'GBP';

export interface Currency {
  label: string;
  code: CurrencyCode;
  symbol: string;
}
