import gql from 'graphql-tag';

export const GET_EXCHANGE_RATES = gql`
    query GetExchangeRates {
        exchangeRates {
            rates {
                code
                country
                currency
                exchangeRate
                amount
            }
            lastCachedAt
        }
    }
`;
