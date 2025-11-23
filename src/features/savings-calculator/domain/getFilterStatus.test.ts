import { describe, it, expect } from 'vitest';
import { getFilterStatus } from './getFilterStatus';
import type { UserInput } from '../types';

describe('getFilterStatus', () => {
  it('필터 미설정: 모든 값이 null이면 비활성/부분아님/유효', () => {
    const userInput: UserInput = {
      targetAmount: null,
      monthlyAmount: null,
      termMonths: null,
    };
    const status = getFilterStatus(userInput);
    expect(status.isFilterActive).toBe(false);
    expect(status.isPartialFilter).toBe(false);
    expect(status.isInvalid).toBe(false);
  });

  it('부분 입력: 월 납입액만 입력된 경우 부분 필터', () => {
    const userInput: UserInput = {
      targetAmount: 10_000_000,
      monthlyAmount: 200_000,
      termMonths: null,
    };
    const status = getFilterStatus(userInput);
    expect(status.isFilterActive).toBe(false);
    expect(status.isPartialFilter).toBe(true);
    expect(status.isInvalid).toBe(false);
  });

  it('잘못된 입력: 음수/0/NaN 입력 시 isInvalid=true', () => {
    const userInput: UserInput = {
      targetAmount: 10_000_000,
      monthlyAmount: -100,
      termMonths: 12,
    };
    const status = getFilterStatus(userInput);
    expect(status.isFilterActive).toBe(false);
    expect(status.isPartialFilter).toBe(false);
    expect(status.isInvalid).toBe(true);
  });
});
