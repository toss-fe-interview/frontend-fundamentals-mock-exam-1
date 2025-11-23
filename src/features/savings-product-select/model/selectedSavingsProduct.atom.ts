import { SavingsProduct } from '@/entities/savings-product/model/savingsProduct.types';
import { atom } from 'jotai';

export const selectedSavingsProductAtom = atom<SavingsProduct | null>(null);
