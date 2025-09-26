import { gql, useQuery } from '@apollo/client';
import { useMemo } from 'react';
import { GET_EXCHANGE_RATES } from 'src/graphql/rates/queries';
import { minutesPassed } from 'src/utils';
import Loader from '../Loader/Loader';
import Table from '../Table/Table';
import { rateColumns } from './columns';
import { RatesTableContainer, RatesWrapper } from './RatesTable.styles';

export default function RatesTable() {
    const { data, loading } = useQuery(GET_EXCHANGE_RATES);
    const rates = data?.exchangeRates.rates;
    const lastCachedAt = data?.exchangeRates.lastCachedAt;
    const date = new Date(lastCachedAt);
    const columns = useMemo(() => {
        return rateColumns;
    }, []);
    return (
        <RatesWrapper>
            {loading ? (
                <Loader />
            ) : (
                <>
                    <RatesTableContainer>
                        <Table columns={columns} data={rates} />
                    </RatesTableContainer>
                    <p>
                        {date.toLocaleString()} (Last cached at {minutesPassed(date)})
                    </p>
                </>
            )}
        </RatesWrapper>
    );
}
