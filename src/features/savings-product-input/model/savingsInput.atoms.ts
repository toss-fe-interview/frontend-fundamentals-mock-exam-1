import { atom } from 'jotai';
import { AvailableTerms, SavingsInput } from './savingsInput.types';

export const savingsInputAtom = atom<SavingsInput>({
  goalAmount: null,
  monthlyAmount: null,
  availableTerms: 12,
});

export const goalAmountAtom = atom(
  get => {
    const goalAmount = get(savingsInputAtom).goalAmount;
    if (goalAmount === null) return '';

    return goalAmount.toLocaleString('ko-KR');
  },
  (_, set, newGoalAmount: string) => {
    if (newGoalAmount === '') {
      set(savingsInputAtom, prev => ({ ...prev, goalAmount: null }));
      return;
    }

    const goalAmountWithoutComma = Number(newGoalAmount.replace(/,/g, ''));
    if (isNaN(goalAmountWithoutComma)) return;

    set(savingsInputAtom, prev => ({ ...prev, goalAmount: goalAmountWithoutComma }));
  }
);

export const monthlyAmountAtom = atom(
  get => {
    const monthlyAmount = get(savingsInputAtom).monthlyAmount;
    if (monthlyAmount === null) return '';

    return monthlyAmount.toLocaleString('ko-KR');
  },
  (_, set, newMonthlyAmount: string) => {
    if (newMonthlyAmount === '') {
      set(savingsInputAtom, prev => ({ ...prev, monthlyAmount: null }));
      return;
    }

    const monthlyAmountWithoutComma = Number(newMonthlyAmount.replace(/,/g, ''));
    if (isNaN(monthlyAmountWithoutComma)) return;

    set(savingsInputAtom, prev => ({ ...prev, monthlyAmount: monthlyAmountWithoutComma }));
  }
);

export const availableTermsAtom = atom(
  get => get(savingsInputAtom).availableTerms,
  (_, set, newAvailableTerm: AvailableTerms) =>
    set(savingsInputAtom, prev => ({ ...prev, availableTerms: newAvailableTerm }))
);
