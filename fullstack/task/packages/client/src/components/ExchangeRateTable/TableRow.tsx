import React from 'react';
import { ExchangeRate } from '../../types/ExchangeRates';

type PropType = {
    rate: ExchangeRate;
};
const TableRow = ({ rate }: PropType) => {
    return (
        <tr className="tr">
            <td>{rate.country}</td>
            <td>{rate.currency}</td>
            <td>{rate.currencyCode}</td>
            <td>{rate.amount}</td>
            <td>{rate.rate}</td>
        </tr>
    );
};

export default TableRow;
