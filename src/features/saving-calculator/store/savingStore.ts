import { create } from 'zustand';
import type { SavingsProduct } from '../types';

interface SavingState {
  savingProducts: SavingsProduct[];
  targetAmount: number;
  monthlyPayment: number;
  term: number;
}

interface SavingActions {
  setSavingProducts: (savingProducts: SavingsProduct[]) => void;
  setTargetAmount: (targetAmount: number) => void;
  setMonthlyPayment: (monthlyPayment: number) => void;
  setTerm: (term: number) => void;
}

const useSavingStore = create<SavingState & SavingActions>(set => ({
  savingProducts: [],
  targetAmount: 0,
  monthlyPayment: 0,
  term: 12,
  setSavingProducts: savingProducts => set({ savingProducts }),
  setTargetAmount: targetAmount => set({ targetAmount }),
  setMonthlyPayment: monthlyPayment => set({ monthlyPayment }),
  setTerm: term => set({ term }),
}));

export default useSavingStore;
