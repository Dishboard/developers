import { Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import { Dashboard } from './pages/Dashboard';
import { ExchangeRates } from './pages/ExchangeRates';
import { Converter } from './pages/Converter';
import { NotFound } from './pages/NotFound';
import { PrivateRoutes } from './routing/PrivateRoutes';

const App = () => {
  return (
    <Routes>
      <Route path={PrivateRoutes.default} element={<MainLayout />}>
        <Route index element={<Dashboard />} />
        <Route path={PrivateRoutes.rates} element={<ExchangeRates />} />
        <Route path={PrivateRoutes.converter} element={<Converter />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
};

export { App };

