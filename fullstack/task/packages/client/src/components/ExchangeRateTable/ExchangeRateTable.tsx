import React from 'react';
import { useExchangeRates } from '../../hooks/useExchangeRates';
import TableHeader from './TableHeader';
import TableRow from './TableRow';
import LastFetched from './LastFetched';

const ExchangeRateTable = () => {
    const { data, loading, error } = useExchangeRates();
    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error fetching exchange rates</p>;

    return (
        <div className="table-card">
            <div className="table-header">
                <h2>Exchange Rates</h2>
                <p className="sub">Latest rates fetched from CNB</p>
                <LastFetched
                    fetchedAt={data?.exchangeRates[0].fetchedAt}
                    className="last_fetched"
                />
            </div>
            <div className="table-scroll">
                <table className="rate-table">
                    <TableHeader />
                    <tbody>
                        {data?.exchangeRates.map((rate) => (
                            <TableRow key={rate.fetchedAt} rate={rate} />
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ExchangeRateTable;
