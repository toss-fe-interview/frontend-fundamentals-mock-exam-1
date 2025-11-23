import { atom } from 'jotai';

export interface SavingsForm {
  goalAmount: number;
  monthlyAmount: number;
  term: 6 | 12 | 24 | undefined;
}

export const savingsFormAtom = atom<SavingsForm>({
  goalAmount: 0,
  monthlyAmount: 0,
  term: undefined,
});
