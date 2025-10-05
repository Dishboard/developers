import { gql } from 'graphql-tag';

export const GET_EXCHANGE_RATES = gql`
    query GetExchangeRates {
        exchangeRates {
            id
            country
            currency
            amount
            code
            rate
            fetchedAt
        }
    }
`;
