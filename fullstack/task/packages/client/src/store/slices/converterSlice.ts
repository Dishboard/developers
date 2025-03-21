import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface ConversionItem {
  id: string;
  fromCurrency: string;
  toCurrency: string;
  amount: number;
  result: number;
  date: string;
}

interface ConverterState {
  fromCurrency: string;
  toCurrency: string;
  amount: number;
  history: ConversionItem[];
}

const loadHistory = (): ConversionItem[] => {
  try {
    const savedHistory = localStorage.getItem('conversionHistory');
    if (savedHistory) {
      return JSON.parse(savedHistory);
    }
  } catch (error) {
    console.error('Failed to load conversion history from localStorage', error);
  }
  return [];
};

const initialState: ConverterState = {
  fromCurrency: 'USD',
  toCurrency: 'EUR',
  amount: 1,
  history: loadHistory(),
};

export const converterSlice = createSlice({
  name: 'converter',
  initialState,
  reducers: {
    setFromCurrency: (state, action: PayloadAction<string>) => {
      state.fromCurrency = action.payload;
    },
    setToCurrency: (state, action: PayloadAction<string>) => {
      state.toCurrency = action.payload;
    },
    setAmount: (state, action: PayloadAction<number>) => {
      state.amount = action.payload;
    },
    addToHistory: (state, action: PayloadAction<ConversionItem>) => {
      state.history = [action.payload, ...state.history.slice(0, 9)];
      
      try {
        localStorage.setItem('conversionHistory', JSON.stringify(state.history));
      } catch (error) {
        console.error('Failed to save conversion history to localStorage', error);
      }
    },
    clearHistory: (state) => {
      state.history = [];
      try {
        localStorage.removeItem('conversionHistory');
      } catch (error) {
        console.error('Failed to clear conversion history from localStorage', error);
      }
    },
  },
});

export const {
  setFromCurrency,
  setToCurrency,
  setAmount,
  addToHistory,
  clearHistory,
} = converterSlice.actions;

export default converterSlice.reducer; 