// 예상 수익 금액
// 공식: `최종 금액 = 월 납입액 * 저축 기간 * (1 + 연이자율 * 0.5)`

const calculateExpectedProfit = (monthlyPayment: number, term: number, interestRate: number) => {
  return monthlyPayment * term * (1 + interestRate * 0.5);
};

// 목표 금액과의 차이
// 공식: `목표 금액과의 차이 = 목표 금액 - 예상 수익 금액`

const calculateDifference = (targetAmount: number, expectedProfit: number) => {
  return targetAmount - expectedProfit;
};

// 추천 월 납입 금액
// 공식: `월 납입액 = 목표 금액 ÷ (저축 기간 * (1 + 연이자율 * 0.5))`
// 1,000원 단위로 반올림

const calculateRecommendedMonthlyPayment = (targetAmount: number, term: number, interestRate: number) => {
  return Math.round(targetAmount / (term * (1 + interestRate * 0.5)) / 1000) * 1000;
};

export { calculateExpectedProfit, calculateDifference, calculateRecommendedMonthlyPayment };
