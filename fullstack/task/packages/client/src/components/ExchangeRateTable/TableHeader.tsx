import React from 'react';

const TableHeader = () => {
    return (
        <thead className="thead">
            <tr>
                <th>Country</th>
                <th>Amount</th>
                <th>Currency</th>
                <th>Code</th>
                <th>Rate</th>
            </tr>
        </thead>
    );
};

export default TableHeader;
