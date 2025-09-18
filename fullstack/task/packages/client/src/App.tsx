import React from 'react';
import { useQuery } from '@apollo/client';
import { GET_EXCHANGE_RATES } from './graphql/queries';
import { ExchangeRate } from './types/ExchangeRate';

interface ExchangeRateResponse {
  exchangeRatesList: ExchangeRate[];
}

function App() {
  const { data, loading, error } = useQuery<ExchangeRateResponse>(GET_EXCHANGE_RATES);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  const exchangeRates = data?.exchangeRatesList || [];

  return (
    <div>
      <h1>Exchange Rates</h1>
      <table border="1">
        <thead>
          <tr>
            <th>Country</th>
            <th>Currency</th>
            <th>Amount</th>
            <th>Code</th>
            <th>Rate</th>
            <th>Last updated at</th>
          </tr>
        </thead>
        <tbody>
          {exchangeRates.map((rate) => (
            <tr key={rate.currencyCode}>
              <td>{rate.country}</td>
              <td>{rate.currency}</td>
              <td>{rate.amount}</td>
              <td>{rate.currencyCode}</td>
              <td>{rate.rate}</td>
              <td>{rate.updatedAtUtc}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;
