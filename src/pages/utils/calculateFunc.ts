import { CALCULATION } from 'pages/constants';

// 예상 수익 금액
// 공식: `최종 금액 = 월 납입액 * 저축 기간 * (1 + 연이자율 * 0.5)`

type CalculateExpectedProfitProps = {
  monthlyPayment: number;
  term: number;
  interestRate: number;
};

const calculateExpectedProfit = ({ monthlyPayment, term, interestRate }: CalculateExpectedProfitProps) => {
  return monthlyPayment * term * (1 + interestRate * CALCULATION.INTEREST_RATE_MULTIPLIER);
};

// 목표 금액과의 차이
// 공식: `목표 금액과의 차이 = 목표 금액 - 예상 수익 금액`

type CalculateDifferenceProps = {
  targetAmount: number;
  expectedProfit: number;
};

const calculateDifference = ({ targetAmount, expectedProfit }: CalculateDifferenceProps) => {
  return targetAmount - expectedProfit;
};

// 추천 월 납입 금액
// 공식: `월 납입액 = 목표 금액 ÷ (저축 기간 * (1 + 연이자율 * 0.5))`
// 1,000원 단위로 반올림

type CalculateRecommendedMonthlyPaymentProps = {
  targetAmount: number;
  term: number;
  interestRate: number;
};

const calculateRecommendedMonthlyPayment = ({
  targetAmount,
  term,
  interestRate,
}: CalculateRecommendedMonthlyPaymentProps) => {
  return (
    Math.round(
      targetAmount / (term * (1 + interestRate * CALCULATION.INTEREST_RATE_MULTIPLIER)) / CALCULATION.ROUNDING_UNIT
    ) * CALCULATION.ROUNDING_UNIT
  );
};

export { calculateExpectedProfit, calculateDifference, calculateRecommendedMonthlyPayment };
