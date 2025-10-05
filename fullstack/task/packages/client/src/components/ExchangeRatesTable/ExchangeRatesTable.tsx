import React from 'react';
import { useExchangeRates } from '../../hooks';
import { formatDate, formatRate } from '../../utils';
import {
    ExchangeRatesContainer,
    ExchangeRatesHeader,
    ExchangeRatesTableContent,
    ExchangeRatesTableHeader,
    ExchangeRatesTableCell,
    ExchangeRatesTableRow,
    ExchangeRatesLoadingMessage,
    ExchangeRatesErrorMessage,
    ExchangeRatesCacheInfo,
} from './ExchangeRatesTable.styles';

interface ExchangeRatesTableProps {}

const ExchangeRatesTable = ({}: ExchangeRatesTableProps) => {
    const { exchangeRates, loading, error } = useExchangeRates();

    if (loading) {
        return (
            <ExchangeRatesContainer>
                <ExchangeRatesHeader>Exchange Rates</ExchangeRatesHeader>
                <ExchangeRatesLoadingMessage>Loading exchange rates...</ExchangeRatesLoadingMessage>
            </ExchangeRatesContainer>
        );
    }

    if (error) {
        return (
            <ExchangeRatesContainer>
                <ExchangeRatesHeader>Exchange Rates</ExchangeRatesHeader>
                <ExchangeRatesErrorMessage>
                    Error loading exchange rates: {error.message}
                </ExchangeRatesErrorMessage>
            </ExchangeRatesContainer>
        );
    }

    const latestFetchTime = exchangeRates.length > 0 ? exchangeRates[0].fetchedAt : null;

    return (
        <ExchangeRatesContainer>
            <ExchangeRatesHeader>Exchange Rates</ExchangeRatesHeader>
            
            {latestFetchTime && (
                <ExchangeRatesCacheInfo>
                    Last updated: {formatDate(latestFetchTime)}
                </ExchangeRatesCacheInfo>
            )}

            <ExchangeRatesTableContent>
                <thead>
                    <tr>
                        <ExchangeRatesTableHeader>Country</ExchangeRatesTableHeader>
                        <ExchangeRatesTableHeader>Currency</ExchangeRatesTableHeader>
                        <ExchangeRatesTableHeader>Amount</ExchangeRatesTableHeader>
                        <ExchangeRatesTableHeader>Code</ExchangeRatesTableHeader>
                        <ExchangeRatesTableHeader>Rate (CZK)</ExchangeRatesTableHeader>
                    </tr>
                </thead>
                <tbody>
                    {exchangeRates.map((rate) => (
                        <ExchangeRatesTableRow key={rate.id}>
                            <ExchangeRatesTableCell>{rate.country}</ExchangeRatesTableCell>
                            <ExchangeRatesTableCell>{rate.currency}</ExchangeRatesTableCell>
                            <ExchangeRatesTableCell>{rate.amount}</ExchangeRatesTableCell>
                            <ExchangeRatesTableCell>{rate.code}</ExchangeRatesTableCell>
                            <ExchangeRatesTableCell>{formatRate(rate.rate)}</ExchangeRatesTableCell>
                        </ExchangeRatesTableRow>
                    ))}
                </tbody>
            </ExchangeRatesTableContent>
        </ExchangeRatesContainer>
    );
};

export default ExchangeRatesTable;