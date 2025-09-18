import { gql } from '@apollo/client';

export const GET_EXCHANGE_RATES = gql`
  query GetExchangeRates {
    exchangeRatesList {
      country
      currency
      currencyCode
      amount
      rate
      updatedAtUtc
    }
  }
`;
