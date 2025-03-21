import React, { Fragment, useEffect, useState } from 'react';
import { Rate } from '../../gql/types';

interface SlidePanelProps {
  isOpen: boolean;
  onClose: () => void;
  rate: Rate | null;
  lastUpdateDate?: string;
}

export const SlidePanel: React.FC<SlidePanelProps> = ({ isOpen, onClose, rate, lastUpdateDate }) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsAnimating(true);
      setTimeout(() => setIsVisible(true), 50);
    } else {
      setIsVisible(false);
      setTimeout(() => setIsAnimating(false), 300);
    }
  }, [isOpen]);

  if (!rate) return null;

  // Format the last update date
  const formatLastUpdateDate = () => {
    try {
      const date = lastUpdateDate ? new Date(lastUpdateDate) : new Date();
      // Format date: March 20, 2025
      const formattedDate = date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
      // Format time: 16:32:02
      const formattedTime = date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
      return `${formattedDate} at ${formattedTime}`;
    } catch (error) {
      return new Date().toLocaleDateString();
    }
  };

  return (
    <div 
      className={`fixed inset-0 overflow-hidden z-50 transition-all duration-300 ease-in-out ${
        isAnimating ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
      aria-labelledby="slide-over-title" 
      role="dialog" 
      aria-modal="true"
    >
      {/* Background overlay */}
      <div 
        className={`fixed inset-0 bg-gray-500 transition-opacity duration-300 ease-in-out ${
          isVisible ? 'bg-opacity-75' : 'bg-opacity-0'
        }`} 
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 flex max-w-full pl-10 sm:pl-16">
        <div 
          className={`w-screen max-w-md transform transition-all duration-500 ease-in-out ${
            isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
          }`}
        >
          <div className="h-full flex flex-col bg-white shadow-xl overflow-y-scroll">
            <div className="flex-1 overflow-y-auto py-6 px-4 sm:px-6">
              <div className="flex items-start justify-between">
                <h2 className="text-lg font-medium text-gray-900" id="slide-over-title">
                  Currency Details
                </h2>
                <div className="ml-3 h-7 flex items-center">
                  <button
                    type="button"
                    className="bg-white rounded-md text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    onClick={onClose}
                  >
                    <span className="sr-only">Close panel</span>
                    <svg className="h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className={`mt-8 transition-opacity duration-300 ease-in-out ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
                <div className="flow-root">
                  <div className="-my-6 divide-y divide-gray-200">
                    {/* Rate details */}
                    <div className="py-6">
                      <div className="flex items-center justify-center mb-6">
                        <div className="rounded-full bg-indigo-100 p-3 transform transition-transform duration-500 ease-in-out scale-100">
                          <div className="rounded-full bg-indigo-500 h-16 w-16 flex items-center justify-center">
                            <span className="text-xl font-bold text-white">{rate.code}</span>
                          </div>
                        </div>
                      </div>
                      
                      <h3 className="text-xl font-bold text-center text-gray-900 mb-6 animate-fade-in">
                        {rate.country} - {rate.currency}
                      </h3>
                      
                      <div className="bg-gray-50 rounded-lg p-4 mb-6 transform transition-all duration-500 ease-in-out">
                        <div className="grid grid-cols-2 gap-3">
                          <div className="col-span-1">
                            <p className="text-sm text-gray-500 mb-1">Exchange Rate:</p>
                            <p className="text-lg font-bold text-indigo-600">{rate.rate}</p>
                          </div>
                          <div className="col-span-1">
                            <p className="text-sm text-gray-500 mb-1">Amount:</p>
                            <p className="text-lg font-bold text-gray-900">{rate.amount}</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="border-t border-gray-200 pt-6 transition-all duration-500 delay-100 ease-in-out">
                        <h4 className="font-medium text-gray-900 mb-3">Historical Performance</h4>
                        <div className="h-48 bg-gray-100 rounded-lg flex items-center justify-center">
                          <p className="text-gray-500 text-sm">
                            Historical chart will be available soon
                          </p>
                        </div>
                      </div>

                      <div className="border-t border-gray-200 pt-6 mt-6 transition-all duration-500 delay-200 ease-in-out">
                        <h4 className="font-medium text-gray-900 mb-3">Additional Information</h4>
                        <dl className="space-y-3">
                          <div>
                            <dt className="text-sm text-gray-500">Last Updated</dt>
                            <dd className="text-sm font-medium text-gray-900">
                              {formatLastUpdateDate()}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-sm text-gray-500">Source</dt>
                            <dd className="text-sm font-medium text-gray-900">
                              European Central Bank
                            </dd>
                          </div>
                        </dl>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="border-t border-gray-200 py-4 px-4 sm:px-6 transition-opacity duration-300 ease-in-out">
              <div className="flex justify-center">
                <button
                  type="button"
                  className="w-full bg-indigo-600 border border-transparent rounded-md shadow-sm py-2 px-4 text-sm font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  onClick={onClose}
                >
                  Close Details
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}; 