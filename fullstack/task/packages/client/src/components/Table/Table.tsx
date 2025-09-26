import { StyledTable, TableCell, TableHeader, TableRow } from './Table.styles';

export interface TableProps<TData extends Record<string, any>> {
    data: TData[];
    columns: TableColumn<TData>[];
}

export interface TableColumn<TData extends Record<string, any>> {
    header: string;
    key: keyof TData;
    render?: (row: TData) => React.ReactNode;
}

export default function Table<TData extends Record<string, any>>({
    columns,
    data = [],
}: TableProps<TData>) {
    return (
        <StyledTable>
            <thead>
                <TableRow>
                    {columns.map((column) => (
                        <TableHeader key={column.key as string}>{column.header}</TableHeader>
                    ))}
                </TableRow>
            </thead>
            <tbody>
                {data.map((row, rowIndex) => (
                    <TableRow key={rowIndex}>
                        {columns.map((column) => (
                            <TableCell key={column.key as string}>
                                {column.render ? column.render(row) : row[column.key]}
                            </TableCell>
                        ))}
                    </TableRow>
                ))}
            </tbody>
        </StyledTable>
    );
}
