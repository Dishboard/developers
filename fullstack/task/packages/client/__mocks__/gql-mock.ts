import gql from 'graphql-tag';

export default gql`
    query GetExchangeRates {
        exchangeRates {
            country
            currency
            currencyCode
            amount
            rate
            createdAtUtc
        }
    }
`;
