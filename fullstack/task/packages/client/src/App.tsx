import { Table } from 'antd';
import { useExchangeRates } from './hooks/exchange-rate.hook';

const App = () => {
    const { data, tableColumns, loading } = useExchangeRates();

    return <Table dataSource={data} columns={tableColumns} loading={loading} />;
};

export default App;
