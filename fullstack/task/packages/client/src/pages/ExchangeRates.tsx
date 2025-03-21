import { useQuery } from '@apollo/client';
import { useEffect, useState } from 'react';
import { LastUpdateBadge } from '../components/LastUpdateBadge';
import { GET_RATES } from '../gql/rates';
import { List } from '../components/List';

export const ExchangeRates = () => {
  const getInitialOptions = () => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const page = parseInt(params.get('page') || '1', 10);
      return {
        limit: 10,
        skip: (page - 1) * 10
      };
    }
    return {
      limit: 10,
      skip: 0
    };
  };

  const [options, setOptions] = useState(getInitialOptions);

  const { data, loading, error, refetch } = useQuery(GET_RATES, {
    variables: {
      options,
    },
    fetchPolicy: 'network-only',
  });

  
  const [lastUpdateDate, setLastUpdateDate] = useState();

  const handlePageChange = (newPage: number) => {
    const newOptions = {
      ...options,
      skip: newPage * options.limit
    };
    setOptions(newOptions);
    
    // Update URL query parameter
    const pageNumber = newPage + 1; // Convert to 1-based for URL
    const url = new URL(window.location.href);
    url.searchParams.set('page', pageNumber.toString());
    window.history.pushState({}, '', url.toString());
  };

  const resetRefetchTimer = () => {
    const timer = setTimeout(() => {
      refetch();
      resetRefetchTimer()
    }, 5 * 60 * 1000); 
  };

  // Initialize URL if it doesn't have page param
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (!params.has('page')) {
        const url = new URL(window.location.href);
        url.searchParams.set('page', '1');
        window.history.replaceState({}, '', url.toString());
      }
    }
  }, []);
  
  useEffect(() => {
    if (data) {
      console.log('Exchange rates data:', data);
      setLastUpdateDate(data?.getRates?.pagination?.lastUpdateDate)
      resetRefetchTimer()
    }
    if (error) {
      console.error('Error fetching exchange rates:', error);
    }
  }, [data, error]);
  
  const isLoading = loading || !data;
  
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Exchange Rates</h1>
        <div className="mt-2">
          <LastUpdateBadge lastUpdateDate={lastUpdateDate}/>
        </div>
      </div>
      
      <div className="mt-4 bg-white shadow rounded-lg overflow-hidden">
        <List
          exchangeRates={data?.getRates?.items}
          pagination={data?.getRates?.pagination}
          loading={isLoading}
        />
        
        {data?.getRates?.pagination && (
          <div className="px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
            <div className="flex-1 flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div className="mb-2 sm:mb-0">
                <p className="text-sm text-gray-700">
                  Showing <span className="font-medium">{data.getRates.pagination.hitsOnPage}</span> of{' '}
                  <span className="font-medium">{data.getRates.pagination.numberOfHits}</span> results
                </p>
              </div>
              <div>
                {/* Mobile pagination (simplified) */}
                <div className="flex justify-between items-center sm:hidden">
                  <button
                    onClick={() => handlePageChange(Math.max(0, (options.skip / options.limit) - 1))}
                    disabled={options.skip === 0}
                    className={`relative inline-flex items-center rounded-md px-4 py-2 text-sm font-medium ${
                      options.skip === 0 
                        ? 'text-gray-300 bg-gray-50' 
                        : 'text-gray-700 bg-white hover:bg-gray-50'
                    }`}
                  >
                    Previous
                  </button>
                  
                  <span className="text-sm text-gray-700">
                    Page {(options.skip / options.limit) + 1} of {data.getRates.pagination.numberOfPages}
                  </span>
                  
                  <button
                    onClick={() => handlePageChange(Math.min(
                      data.getRates.pagination.numberOfPages - 1,
                      (options.skip / options.limit) + 1
                    ))}
                    disabled={(options.skip / options.limit) >= data.getRates.pagination.numberOfPages - 1}
                    className={`relative inline-flex items-center rounded-md px-4 py-2 text-sm font-medium ${
                      (options.skip / options.limit) >= data.getRates.pagination.numberOfPages - 1
                        ? 'text-gray-300 bg-gray-50'
                        : 'text-gray-700 bg-white hover:bg-gray-50'
                    }`}
                  >
                    Next
                  </button>
                </div>
                
                {/* Desktop pagination (full) */}
                <nav className="hidden sm:inline-flex -space-x-px rounded-md shadow-sm" aria-label="Pagination">
                  <button
                    onClick={() => handlePageChange(Math.max(0, (options.skip / options.limit) - 1))}
                    disabled={options.skip === 0}
                    className={`relative inline-flex items-center rounded-l-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0 ${
                      options.skip === 0 ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                  >
                    <span className="sr-only">Previous</span>
                    <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path fillRule="evenodd" d="M12.79 5.23a.75.75 0 01-.02 1.06L8.832 10l3.938 3.71a.75.75 0 11-1.04 1.08l-4.5-4.25a.75.75 0 010-1.08l4.5-4.25a.75.75 0 011.06.02z" clipRule="evenodd" />
                    </svg>
                  </button>
                  
                  {Array.from({ length: Math.min(5, data.getRates.pagination.numberOfPages) }, (_, i) => {
                    const currentPage = options.skip / options.limit;
                    let pageNum;
                    
                    if (data.getRates.pagination.numberOfPages <= 5) {
                      pageNum = i;
                    } else {
                      const startPage = Math.max(0, Math.min(
                        currentPage - 2,
                        data.getRates.pagination.numberOfPages - 5
                      ));
                      pageNum = startPage + i;
                    }
                    
                    return (
                      <button
                        key={pageNum}
                        onClick={() => handlePageChange(pageNum)}
                        className={`relative inline-flex items-center px-4 py-2 text-sm font-semibold ${
                          currentPage === pageNum
                            ? 'z-10 bg-blue-600 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600'
                            : 'text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:outline-offset-0'
                        }`}
                      >
                        {pageNum + 1}
                      </button>
                    );
                  })}
                  
                  <button
                    onClick={() => handlePageChange(Math.min(
                      data.getRates.pagination.numberOfPages - 1,
                      (options.skip / options.limit) + 1
                    ))}
                    disabled={(options.skip / options.limit) >= data.getRates.pagination.numberOfPages - 1}
                    className={`relative inline-flex items-center rounded-r-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0 ${
                      (options.skip / options.limit) >= data.getRates.pagination.numberOfPages - 1 ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                  >
                    <span className="sr-only">Next</span>
                    <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clipRule="evenodd" />
                    </svg>
                  </button>
                </nav>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}; 