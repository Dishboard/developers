import React from 'react';
import { useQuery } from '@apollo/client';
import { gql } from 'graphql-tag';
import styled from 'styled-components';
import ExchangeRateTable, { ExchangeRate } from './ExchangeRateTable';

interface ExchangeRatesData {
    exchangeRates: {
        rates: ExchangeRate[];
        lastUpdated: string;
        isFromCache: boolean;
    };
}

const EXCHANGE_RATES_QUERY = gql`
    query GetExchangeRates {
        exchangeRates {
            rates {
                id
                currencyCode
                country
                currency
                amount
                rate
                createdAt
                updatedAt
            }
            lastUpdated
            isFromCache
        }
    }
`;

const Container = styled.div`
    max-width: 1200px;
    margin: 0 auto;
    padding: 20px;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
`;

const Header = styled.h1`
    color: #333;
    text-align: center;
    margin-bottom: 30px;
`;

interface CacheInfoProps {
    $isFromCache?: boolean;
    children?: React.ReactNode;
}

const CacheInfo = styled.div<CacheInfoProps>`
    background: ${(props) => (props.$isFromCache ? '#e8f5e8' : '#fff3cd')};
    border: 1px solid ${(props) => (props.$isFromCache ? '#4caf50' : '#ffc107')};
    border-radius: 8px;
    padding: 15px;
    margin-bottom: 20px;
    text-align: center;
`;

const Loading = styled.div`
    text-align: center;
    padding: 40px;
    color: #6c757d;
`;

const Error = styled.div`
    background: #f8d7da;
    border: 1px solid #f5c6cb;
    color: #721c24;
    padding: 15px;
    border-radius: 8px;
    text-align: center;
`;

const App: React.FC = () => {
    const { loading, error, data } = useQuery<ExchangeRatesData>(EXCHANGE_RATES_QUERY);

    if (loading) return <Loading>Loading exchange rates...</Loading>;
    if (error) return <Error>Error loading exchange rates: {error.message}</Error>;

    const { rates, lastUpdated = '', isFromCache } = data?.exchangeRates || {};

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleString();
    };

    const getTimeAgo = (dateString: string) => {
        const now = new Date();
        const date = new Date(dateString);
        const diffMs = now.getTime() - date.getTime();
        const diffMins = Math.floor(diffMs / (1000 * 60));
        const diffHours = Math.floor(diffMins / 60);
        const diffDays = Math.floor(diffHours / 24);

        if (diffDays > 0) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
        if (diffHours > 0) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
        if (diffMins > 0) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
        return 'Just now';
    };

    if (!data?.exchangeRates) {
        return <Error>No exchange rates data available</Error>;
    }

    return (
        <Container>
            <Header>Czech National Bank Exchange Rates</Header>

            <CacheInfo $isFromCache={isFromCache}>
                <strong>{isFromCache ? 'Data from cache' : 'Fresh data from bank'}</strong>
                <br />
                Last updated: {formatDate(lastUpdated)} ({getTimeAgo(lastUpdated)})
            </CacheInfo>

            <ExchangeRateTable rates={rates || []} />
        </Container>
    );
};

export default App;
