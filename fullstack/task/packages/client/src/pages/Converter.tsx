import { useQuery } from '@apollo/client';
import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Loader } from '../components/Loader';
import { GET_RATES } from '../gql/rates';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { addToHistory, clearHistory, ConversionItem, setAmount, setFromCurrency, setToCurrency } from '../store/slices/converterSlice';

export const Converter = () => {
  const dispatch = useAppDispatch();
  const { fromCurrency, toCurrency, amount, history } = useAppSelector((state) => state.converter);
  
  const [result, setResult] = useState<number | null>(null);
  
  const { data, loading, error } = useQuery(GET_RATES, {
    variables: {
      options: {
        limit: 100,
        skip: 0
      },
    },
    fetchPolicy: 'network-only',
  });
  
  const currencies = data?.getRates?.items?.map((rate: any) => ({
    code: rate.code,
    name: `${rate.country} - ${rate.currency} (${rate.code})`,
    rate: rate.rate,
    amount: rate.amount
  })) || [];
  
  const handleConvert = () => {
    if (!data) return;
    
    const fromRate = currencies.find((c: any) => c.code === fromCurrency);
    const toRate = currencies.find((c: any) => c.code === toCurrency);
    
    if (!fromRate || !toRate) return;
    
    const amountInBaseCurrency = amount * (fromRate.rate / fromRate.amount);
    const convertedAmount = amountInBaseCurrency / (toRate.rate / toRate.amount);
    
    setResult(convertedAmount);
    
    const historyItem: ConversionItem = {
      id: uuidv4(),
      fromCurrency,
      toCurrency,
      amount,
      result: convertedAmount,
      date: new Date().toISOString(),
    };
    
    dispatch(addToHistory(historyItem));
  };
  
  const formatNumber = (num: number) => {
    return num.toLocaleString('en-US', { 
      minimumFractionDigits: 2,
      maximumFractionDigits: 4 
    });
  };
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };
  
  const handleClearHistory = () => {
    if (window.confirm('Are you sure you want to clear your conversion history?')) {
      dispatch(clearHistory());
    }
  };
  
  if (loading) {
    return (
      <div className="flex justify-center items-center p-8">
        <Loader type="page" />
      </div>
    );
  }
  
  if (error) {
    return (
      <div className="bg-red-50 border-l-4 border-red-500 p-4 my-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <p className="text-sm text-red-700">Failed to load exchange rates: {error.message}</p>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Currency Converter</h1>
        <p className="mt-2 text-sm text-gray-600">Convert between currencies using the latest exchange rates</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3">
          <div className="bg-white shadow rounded-lg p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">

              <div>
                <label htmlFor="fromCurrency" className="block text-sm font-medium text-gray-700 mb-1">
                  From Currency
                </label>
                <select
                  id="fromCurrency"
                  className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                  value={fromCurrency}
                  onChange={(e) => dispatch(setFromCurrency(e.target.value))}
                >
                  {currencies.map((currency: any) => (
                    <option key={`from-${currency.code}`} value={currency.code}>
                      {currency.name}
                    </option>
                  ))}
                </select>
              </div>
              
              {/* To Currency */}
              <div>
                <label htmlFor="toCurrency" className="block text-sm font-medium text-gray-700 mb-1">
                  To Currency
                </label>
                <select
                  id="toCurrency"
                  className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                  value={toCurrency}
                  onChange={(e) => dispatch(setToCurrency(e.target.value))}
                >
                  {currencies.map((currency: any) => (
                    <option key={`to-${currency.code}`} value={currency.code}>
                      {currency.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            
            {/* Amount */}
            <div className="mb-6">
              <label htmlFor="amount" className="block text-sm font-medium text-gray-700 mb-1">
                Amount
              </label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <input
                  type="number"
                  id="amount"
                  className="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-3 pr-12 sm:text-sm border-gray-300 rounded-md"
                  placeholder="0.00"
                  value={amount}
                  min="0"
                  step="0.01"
                  onChange={(e) => dispatch(setAmount(parseFloat(e.target.value) || 0))}
                />
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <span className="text-gray-500 sm:text-sm">{fromCurrency}</span>
                </div>
              </div>
            </div>
            
            {/* Convert Button */}
            <button
              type="button"
              className="w-full inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              onClick={handleConvert}
            >
              <svg className="mr-2 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
              Convert
            </button>
            
            {/* Result */}
            {result !== null && (
              <div className="mt-6 bg-gray-50 border border-gray-200 rounded-lg p-4">
                <div className="text-center">
                  <p className="text-sm text-gray-500 mb-1">Result</p>
                  <div className="flex items-center justify-center">
                    <span className="text-3xl font-bold text-indigo-600">{formatNumber(result)}</span>
                    <span className="ml-2 text-gray-700">{toCurrency}</span>
                  </div>
                  <p className="mt-3 text-sm text-gray-600">
                    {`${formatNumber(amount)} ${fromCurrency} = ${formatNumber(result)} ${toCurrency}`}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Conversion History */}
        <div className="lg:col-span-2">
          <div className="bg-white shadow rounded-lg p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-medium text-gray-900">Conversion History</h2>
              {history.length > 0 && (
                <button
                  type="button"
                  className="text-sm text-red-600 hover:text-red-800"
                  onClick={handleClearHistory}
                >
                  Clear history
                </button>
              )}
            </div>
            
            {history.length === 0 ? (
              <div className="text-center py-6">
                <p className="text-gray-500">No conversions yet</p>
              </div>
            ) : (
              <div className="overflow-y-auto max-h-96">
                <ul className="divide-y divide-gray-200">
                  {history.map((item) => (
                    <li key={item.id} className="py-4">
                      <div className="flex flex-col">
                        <div className="flex justify-between items-start">
                          <div className="text-sm font-medium text-gray-900">
                            {formatNumber(item.amount)} {item.fromCurrency} to {item.toCurrency}
                          </div>
                          <div className="ml-2 text-sm text-gray-500">{formatDate(item.date)}</div>
                        </div>
                        <div className="mt-1 text-sm text-gray-600">
                          Result: <span className="font-semibold">{formatNumber(item.result)} {item.toCurrency}</span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}; 