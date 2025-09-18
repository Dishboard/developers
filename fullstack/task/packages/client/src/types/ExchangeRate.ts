export interface ExchangeRate {
  country: string;
  currency: string;
  amount: number;
  currencyCode: string;
  rate: number;
  updatedAtUtc?: string;
}
