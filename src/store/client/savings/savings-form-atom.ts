import { atom } from 'jotai';

export interface SavingsForm {
  goalAmount?: number;
  monthlyAmount?: number;
  term?: 6 | 12 | 24;
}

export const savingsFormAtom = atom<SavingsForm>({
  goalAmount: 0 || undefined,
  monthlyAmount: 0 || undefined,
  term: 0 || undefined,
});
