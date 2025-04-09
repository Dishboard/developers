import { ExchangeRate } from '../graphql/types/exchange-rate';

export type ExchangeRatesTableProps = {
  data: ExchangeRate[];
};

export function ExchangeRatesTable({ data }: ExchangeRatesTableProps) {
  return (
    <table>
      <thead>
      <tr>
        <th>Country</th>
        <th>Currency</th>
        <th>Amount</th>
        <th>Code</th>
        <th>Rate</th>
      </tr>
      </thead>
      <tbody>
      {data.map(({ country, currency, amount, currencyCode, rate }) => (
        <tr data-testid={currencyCode} key={currencyCode}>
          <td data-testid={`country-${currencyCode}`}>{country}</td>
          <td data-testid={`currency-${currencyCode}`}>{currency}</td>
          <td data-testid={`amount-${currencyCode}`}>{amount}</td>
          <td data-testid={`currencyCode-${currencyCode}`}>{currencyCode}</td>
          <td data-testid={`rate-${currencyCode}`}>{rate}</td>
        </tr>
      ))}
      </tbody>
    </table>
  );
}
