import { create } from 'zustand';
import type { SavingsInput, SavingsProduct, SavingsTerm } from '../api/types';

export type TabValue = 'products' | 'results';

interface SavingsStore {
  input: SavingsInput;
  setTargetAmount: (amount: number) => void;
  setMonthlyAmount: (amount: number) => void;
  setTerm: (term: SavingsTerm) => void;
  resetInput: () => void;

  selectedProduct: SavingsProduct | null;
  selectProduct: (product: SavingsProduct) => void;
  clearSelection: () => void;

  activeTab: TabValue;
  setActiveTab: (tab: TabValue) => void;
}

const INITIAL_INPUT: SavingsInput = {
  targetAmount: 0,
  monthlyAmount: 0,
  term: 12,
};

export const useSavingsStore = create<SavingsStore>(set => ({
  input: INITIAL_INPUT,
  setTargetAmount: amount =>
    set(state => ({
      input: { ...state.input, targetAmount: amount },
    })),
  setMonthlyAmount: amount =>
    set(state => ({
      input: { ...state.input, monthlyAmount: amount },
    })),
  setTerm: term =>
    set(state => ({
      input: { ...state.input, term },
    })),
  resetInput: () => set({ input: INITIAL_INPUT }),

  selectedProduct: null,
  selectProduct: product =>
    set(state => ({
      selectedProduct: state.selectedProduct?.id === product.id ? null : product,
    })),
  clearSelection: () => set({ selectedProduct: null }),

  activeTab: 'products',
  setActiveTab: tab => set({ activeTab: tab }),
}));
