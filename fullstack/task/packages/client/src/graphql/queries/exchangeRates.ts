import { gql } from '@apollo/client';

export const GET_EXCHANGE_RATES = gql`
    query {
        exchangeRates {
            country
            validFor
            rate
            order
            currency
            currencyCode
            amount
            fetchedAt
        }
    }
`;
