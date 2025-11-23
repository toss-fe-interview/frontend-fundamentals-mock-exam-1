import { SavingsProduct } from '@/entities/savings-product/model/savingsProduct.types';
import { atom } from 'jotai';

/** 선택된 적금 상품 아톰 */
export const selectedSavingsProductAtom = atom<SavingsProduct | null>(null);
