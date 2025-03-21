import { useEffect, useState } from 'react';
import { Pagination, Rate } from "../../gql/types";
import { Loader } from "../Loader";
import { SlidePanel } from "../SlidePanel";

interface ListProps {
  exchangeRates?: Rate[];
  pagination?: Pagination;
  loading: boolean;
}

const formatNumber = (num: number) => {
  return num.toLocaleString('en-US', { 
    minimumFractionDigits: 2,
    maximumFractionDigits: 4 
  });
};

const TableHead = () => {
  return (
    <thead className="bg-gray-50">
      <tr>
        <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-700 sm:pl-6">
          Country
        </th>
        <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-700">
          Currency
        </th>
        <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-700">
          Amount
        </th>
        <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-700">
          Code
        </th>
        <th scope="col" className="px-3 py-3.5 text-center text-sm font-semibold text-gray-700">
          Rate
        </th>
      </tr>
    </thead>
  );
};

export const List = ({ exchangeRates, pagination, loading }: ListProps) => {
  const [selectedRate, setSelectedRate] = useState<Rate | null>(null);
  const [slidePanelOpen, setSlidePanelOpen] = useState(false);
  const [animate, setAnimate] = useState(false);
  
  useEffect(() => {
    if (exchangeRates && exchangeRates.length > 0) {
      setAnimate(false); 
      setTimeout(() => setAnimate(true), 100); 
    }
  }, [exchangeRates]);
  
  const handleRateClick = (rate: Rate) => {
    setSelectedRate(rate);
    setSlidePanelOpen(true);
  };
  
  const closeSlidePanel = () => {
    setSlidePanelOpen(false);
    setTimeout(() => setSelectedRate(null), 300); 
  };
  
  useEffect(() => {
    console.log("List component received data:", { exchangeRates, pagination });
  }, [exchangeRates, pagination]);
  
  if (loading) {
    return (
      <div className="flex justify-center items-center p-8">
        <Loader type="page" />
      </div>
    );
  }
  
  return (
    <>
      <div className="flow-root">
        <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
          <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
            <table className="min-w-full divide-y divide-gray-300">
              <TableHead />
              <tbody className="divide-y divide-gray-200 bg-white">
                {(!exchangeRates || exchangeRates.length === 0 || pagination?.numberOfHits === 0) && (
                  <tr>
                    <td colSpan={5}>
                      <div className="py-10">
                        <div className="text-center">
                          <svg 
                            className="mx-auto h-12 w-12 text-gray-400" 
                            fill="none" 
                            viewBox="0 0 24 24" 
                            stroke="currentColor" 
                            aria-hidden="true"
                          >
                            <path 
                              strokeLinecap="round" 
                              strokeLinejoin="round" 
                              strokeWidth="2" 
                              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" 
                            />
                          </svg>
                          <h3 className="mt-2 text-sm font-medium text-gray-900">No exchange rates available</h3>
                          <p className="mt-1 text-sm text-gray-500">There are no exchange rates to display at this moment.</p>
                        </div>
                      </div>
                    </td>
                  </tr>
                )}
                
                {exchangeRates && exchangeRates.length > 0 && exchangeRates.map((rate: Rate, index: number) => (
                  <tr 
                    key={rate.id}
                    className={`
                      ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                      hover:bg-blue-50
                      hover:shadow-md
                      transform
                      transition-all
                      duration-300
                      ease-in-out
                      hover:scale-[1.01]
                      hover:z-10
                      relative
                      cursor-pointer
                      ${animate ? 'animate-fade-in opacity-0' : 'opacity-0'}
                    `}
                    style={{ animationDelay: `${index * 50}ms` }}
                    onClick={() => handleRateClick(rate)}
                  >
                    <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
                      {rate.country}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-700">
                      {rate.currency}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-700 text-center">
                      {formatNumber(rate.amount)}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-700 text-center font-mono">
                      {rate.code}
                    </td>
                    <td className="whitespace-nowrap px-3 py-4 text-sm text-blue-700 text-center font-bold">
                      {formatNumber(rate.rate)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      
      <SlidePanel
        isOpen={slidePanelOpen}
        onClose={closeSlidePanel}
        rate={selectedRate}
        lastUpdateDate={pagination?.lastUpdateDate}
      />
    </>
  );
};
